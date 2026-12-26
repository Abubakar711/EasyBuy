import express from "express";
import {
  createCheckoutSessionController,
  paymentStatusController,
} from "../controller/paymentController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const paymentRouter = express.Router();

paymentRouter.post("/create-checkout-session", authMiddleware, createCheckoutSessionController);
paymentRouter.get("/payment-status/:tracker", authMiddleware, paymentStatusController);

export default paymentRouter;
