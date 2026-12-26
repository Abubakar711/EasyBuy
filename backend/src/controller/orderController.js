import Order from "../model/orderModel.js";

export const fetchOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.id,
      paymentStatus: "completed",
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      data: orders,
    });
  } catch (error) {
    console.error("Could not fetch orders:", error.message);
    return res.status(500).json({
      status: false,
      message: "We couldn't load your orders.",
    });
  }
};
