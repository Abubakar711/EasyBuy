import { createHmac, timingSafeEqual } from "node:crypto";
import mongoose from "mongoose";
import Order from "../model/orderModel.js";
import Payment from "../model/paymentModel.js";
import Product from "../model/productModel.js";
import {
  getSafepayClient,
  getSafepayPublicApiKey,
  getSafepayWebhookSecret,
} from "../config/safepay.js";

const MAX_CART_ITEMS = 20;
const MAX_ITEM_QUANTITY = 99;
const CURRENCY = "PKR";
const TRACKER_PATTERN = /^track_[a-zA-Z0-9-]+$/;

export class CheckoutError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = "CheckoutError";
    this.statusCode = statusCode;
  }
}

const normalizeItems = (items) => {
  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_CART_ITEMS) {
    throw new CheckoutError(400, "Your cart is empty or contains too many items.");
  }

  const quantities = new Map();
  for (const item of items) {
    const productId = String(item?.productId || "");
    const quantity = item?.quantity;

    if (!/^[a-f\d]{24}$/i.test(productId)) {
      throw new CheckoutError(400, "Your cart contains an invalid product.");
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_ITEM_QUANTITY) {
      throw new CheckoutError(400, "Cart quantities must be between 1 and 99.");
    }

    const combinedQuantity = (quantities.get(productId) || 0) + quantity;
    if (combinedQuantity > MAX_ITEM_QUANTITY) {
      throw new CheckoutError(400, "A cart item exceeds the maximum quantity.");
    }
    quantities.set(productId, combinedQuantity);
  }

  return Array.from(quantities, ([productId, quantity]) => ({
    productId,
    quantity,
  }));
};

const amountInMinorUnits = (amount) => {
  const minorUnits = Math.round(amount * 100);
  if (!Number.isSafeInteger(minorUnits) || minorUnits <= 0) {
    throw new CheckoutError(400, "The order total is invalid.");
  }
  return minorUnits;
};

const getFrontendUrl = () => {
  const configuredUrl = process.env.FRONTEND_URL;
  if (!configuredUrl) {
    throw new CheckoutError(503, "FRONTEND_URL is not configured.");
  }
  let frontendUrl;

  try {
    frontendUrl = new URL(configuredUrl);
  } catch {
    throw new CheckoutError(500, "FRONTEND_URL must be a valid URL.");
  }

  const isLocalhost = ["localhost", "127.0.0.1"].includes(frontendUrl.hostname);
  if (frontendUrl.protocol !== "https:" && !(frontendUrl.protocol === "http:" && isLocalhost)) {
    throw new CheckoutError(500, "FRONTEND_URL must use HTTPS outside localhost.");
  }

  return frontendUrl.origin;
};

export const createCheckoutSession = async (userId, cartItems) => {
  if (!mongoose.isValidObjectId(userId)) {
    throw new CheckoutError(401, "Please log in before checking out.");
  }

  const items = normalizeItems(cartItems);
  const productIds = items.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: productIds } });
  const productsById = new Map(products.map((product) => [String(product._id), product]));

  if (products.length !== productIds.length) {
    throw new CheckoutError(404, "One or more products are no longer available.");
  }

  const orderItems = items.map(({ productId, quantity }) => {
    const product = productsById.get(productId);
    if (product.isActive === false) {
      throw new CheckoutError(409, `${product.name} is no longer available.`);
    }
    if (!Number.isFinite(product.price) || product.price <= 0) {
      throw new CheckoutError(409, `${product.name} has an invalid price.`);
    }
    if (product.stock < quantity) {
      throw new CheckoutError(409, `There is not enough stock for ${product.name}.`);
    }

    return {
      productId: product._id,
      productName: product.name,
      quantity,
      unitPrice: product.price,
    };
  });

  const totalAmount =
    Math.round(
      orderItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0) * 100
    ) / 100;
  const frontendUrl = getFrontendUrl();
  const paymentId = new mongoose.Types.ObjectId();
  const placeholderTracker = `pending_${paymentId}`;
  const { client, publicApiKey } = getSafepayClient();

  await Payment.create({
    _id: paymentId,
    userId,
    items: orderItems,
    amount: totalAmount,
    currency: CURRENCY,
    paymentType: "safepay",
    status: "pending",
    transactionId: placeholderTracker,
  });

  try {
    const session = await client.payments.session.setup({
      merchant_api_key: publicApiKey,
      intent: "CYBERSOURCE",
      mode: "payment",
      entry_mode: "raw",
      currency: CURRENCY,
      amount: amountInMinorUnits(totalAmount),
      metadata: {
        source: "easybuy",
        order_id: String(paymentId),
      },
    });

    const trackerToken = session?.data?.tracker?.token;
    if (typeof trackerToken !== "string" || !TRACKER_PATTERN.test(trackerToken)) {
      throw new Error("Safepay returned an invalid payment tracker.");
    }

    const trackerUpdate = await Payment.updateOne(
      { _id: paymentId, status: "pending" },
      { $set: { transactionId: trackerToken } }
    );
    if (trackerUpdate.modifiedCount !== 1) {
      throw new Error("The payment tracker could not be saved.");
    }

    const passport = await client.client.passport.create();
    const passportToken = passport?.data;
    if (typeof passportToken !== "string" || !passportToken) {
      throw new Error("Safepay did not return a checkout token.");
    }

    const checkoutUrl = client.checkout.createCheckoutUrl({
      env: "sandbox",
      tbt: passportToken,
      tracker: trackerToken,
      source: "hosted",
      order_id: String(paymentId),
      redirect_url: `${frontendUrl}/payment/result`,
      cancel_url: `${frontendUrl}/checkout?cancelled=1`,
    });
    if (typeof checkoutUrl !== "string" || !checkoutUrl.startsWith("https://")) {
      throw new Error("Safepay returned an invalid checkout URL.");
    }

    return {
      checkoutUrl,
      amount: totalAmount,
      currency: CURRENCY,
    };
  } catch (error) {
    try {
      await Payment.updateOne(
        { _id: paymentId, status: "pending" },
        { $set: { status: "failed" } }
      );
    } catch (updateError) {
      console.error("Could not mark the failed Safepay checkout:", updateError.message);
    }

    console.error("Could not initialize Safepay checkout:", error.message);
    if (error instanceof CheckoutError) throw error;
    throw new CheckoutError(502, "We couldn't start Safepay checkout. Please try again.");
  }
};

export const getPaymentStatus = async (userId, trackerToken) => {
  if (typeof trackerToken !== "string" || !TRACKER_PATTERN.test(trackerToken)) {
    throw new CheckoutError(400, "A valid payment tracker is required.");
  }

  const payment = await Payment.findOne({
    userId,
    transactionId: trackerToken,
  }).select("status orderId amount currency");

  if (!payment) {
    throw new CheckoutError(404, "Payment was not found.");
  }

  return {
    status: payment.status,
    orderId: payment.orderId ? String(payment.orderId) : null,
    amount: payment.amount,
    currency: payment.currency,
  };
};

const verifyWebhook = (rawBody, signature) => {
  if (!Buffer.isBuffer(rawBody) || typeof signature !== "string") {
    throw new CheckoutError(400, "Invalid Safepay webhook request.");
  }

  const webhookSecret = getSafepayWebhookSecret();
  const expectedSignature = createHmac("sha512", webhookSecret)
    .update(rawBody)
    .digest();
  if (!/^[a-f\d]+$/i.test(signature)) {
    throw new CheckoutError(400, "Invalid Safepay webhook signature.");
  }

  const receivedSignature = Buffer.from(signature, "hex");
  if (
    receivedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(receivedSignature, expectedSignature)
  ) {
    throw new CheckoutError(400, "Invalid Safepay webhook signature.");
  }

  try {
    return JSON.parse(rawBody.toString("utf8"));
  } catch {
    throw new CheckoutError(400, "Invalid Safepay webhook payload.");
  }
};

const setPaymentStatus = async (paymentId, fromStatus, toStatus) => {
  const result = await Payment.updateOne(
    { _id: paymentId, status: fromStatus },
    { $set: { status: toStatus } }
  );
  if (result.modifiedCount !== 1) {
    throw new Error(`Could not update payment status to ${toStatus}.`);
  }
};

export const handleSafepayWebhook = async (rawBody, signature) => {
  const event = verifyWebhook(rawBody, signature);
  if (event.merchant_api_key !== getSafepayPublicApiKey()) {
    throw new CheckoutError(400, "Safepay webhook account did not match.");
  }
  if (event.type !== "payment.succeeded") {
    return { ignored: true };
  }

  const data = event.data;
  const trackerToken = data?.tracker;
  const paymentId = data?.metadata?.order_id;
  if (
    typeof trackerToken !== "string" ||
    !TRACKER_PATTERN.test(trackerToken) ||
    !mongoose.isValidObjectId(paymentId)
  ) {
    throw new CheckoutError(400, "Safepay webhook is missing payment details.");
  }

  const payment = await Payment.findOne({
    _id: paymentId,
    transactionId: trackerToken,
  });
  if (!payment) {
    console.warn("Ignoring Safepay event for an unknown payment tracker.");
    return { ignored: true };
  }

  if (payment.status === "completed") {
    return { duplicate: true };
  }
  if (["failed", "refunded", "refund_pending"].includes(payment.status)) {
    return { ignored: true };
  }

  if (
    data.state !== "TRACKER_ENDED" ||
    data.amount !== amountInMinorUnits(payment.amount) ||
    data.currency !== payment.currency
  ) {
    throw new CheckoutError(400, "Safepay payment details did not match the order.");
  }

  const claimedPayment = await Payment.findOneAndUpdate(
    { _id: payment._id, status: "pending" },
    { $set: { status: "processing" } },
    { new: true }
  );
  if (!claimedPayment) {
    const currentPayment = await Payment.findById(payment._id);
    if (currentPayment?.status === "completed") return { duplicate: true };
    if (currentPayment?.status === "processing") {
      throw new CheckoutError(503, "Safepay payment is already being processed.");
    }
    return { ignored: true };
  }

  const decrementedItems = [];
  let order;
  try {
    for (const item of claimedPayment.items) {
      const result = await Product.updateOne(
        {
          _id: item.productId,
          isActive: { $ne: false },
          stock: { $gte: item.quantity },
        },
        { $inc: { stock: -item.quantity } }
      );
      if (result.modifiedCount !== 1) {
        throw new CheckoutError(
          409,
          `${item.productName} is no longer available in the requested quantity.`
        );
      }
      decrementedItems.push(item);
    }

    order = await Order.create({
      userId: claimedPayment.userId,
      products: claimedPayment.items,
      totalAmount: claimedPayment.amount,
      status: "pending",
      paymentStatus: "completed",
    });

    const paymentUpdate = await Payment.updateOne(
      { _id: claimedPayment._id, status: "processing" },
      { $set: { status: "completed", orderId: order._id } }
    );
    if (paymentUpdate.modifiedCount !== 1) {
      throw new Error("The completed order could not be linked to its payment.");
    }
  } catch (error) {
    let cleanupFailed = false;
    if (order) {
      try {
        const deletion = await Order.deleteOne({ _id: order._id });
        if (deletion.deletedCount !== 1) {
          throw new Error("The unconfirmed order was not deleted.");
        }
      } catch (deleteError) {
        cleanupFailed = true;
        console.error("Could not remove an unconfirmed order:", deleteError.message);
        try {
          await Order.updateOne(
            { _id: order._id },
            { $set: { status: "cancelled", paymentStatus: "failed" } }
          );
        } catch (updateError) {
          console.error("Could not mark an unconfirmed order as failed:", updateError.message);
        }
      }
    }

    for (const item of decrementedItems) {
      try {
        const restoration = await Product.updateOne(
          { _id: item.productId },
          { $inc: { stock: item.quantity } }
        );
        if (restoration.modifiedCount !== 1) {
          throw new Error("Product stock was not restored.");
        }
      } catch (restoreError) {
        cleanupFailed = true;
        console.error(`Could not restore stock for ${item.productName}:`, restoreError.message);
      }
    }

    const needsManualReview =
      cleanupFailed || (error instanceof CheckoutError && error.statusCode === 409);
    await setPaymentStatus(
      claimedPayment._id,
      "processing",
      needsManualReview ? "refund_pending" : "pending"
    );

    if (needsManualReview) {
      console.error("Safepay payment needs manual refund/reconciliation:", error.message);
      return { refundPending: true };
    }

    console.error("Could not finalize Safepay order; webhook should be retried:", error.message);
    throw new CheckoutError(503, "Order finalization failed; Safepay should retry the webhook.");
  }

  return { orderId: String(order._id) };
};
