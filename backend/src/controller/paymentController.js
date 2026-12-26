import {
  createCheckoutSession,
  getPaymentStatus,
  handleSafepayWebhook,
} from "../services/paymentService.js";

const sendCheckoutError = (res, error, fallbackMessage) => {
  const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  if (statusCode >= 500) {
    console.error("Checkout error:", error.message);
  }

  return res.status(statusCode).json({
    status: false,
    message: error.message || fallbackMessage,
  });
};

export const createCheckoutSessionController = async (req, res) => {
  try {
    const result = await createCheckoutSession(req.user.id, req.body?.items);
    return res.status(201).json({ status: true, data: result });
  } catch (error) {
    return sendCheckoutError(res, error, "Unable to start checkout.");
  }
};

export const paymentStatusController = async (req, res) => {
  try {
    const result = await getPaymentStatus(req.user.id, req.params.tracker);
    return res.status(200).json({ status: true, data: result });
  } catch (error) {
    return sendCheckoutError(res, error, "Unable to check payment status.");
  }
};

export const safepayWebhookController = async (req, res) => {
  try {
    await handleSafepayWebhook(req.body, req.headers["x-sfpy-signature"]);
    return res.sendStatus(200);
  } catch (error) {
    const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
    if (statusCode >= 500) {
      console.error("Safepay webhook error:", error.message);
    }
    return res.status(statusCode).send(error.message || "Unable to process webhook.");
  }
};
