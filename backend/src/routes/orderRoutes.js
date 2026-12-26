import express from "express";
import { fetchOrders } from "../controller/orderController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const orderRouter = express.Router();

orderRouter.get("/orders", authMiddleware, fetchOrders);

export default orderRouter;
