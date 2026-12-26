import express from "express";
import "dotenv/config";
import cors from "cors";
import { connectDB } from "./src/config/db.config.js";
import userRouter from "./src/routes/userRoute.js";
import authRouter from "./src/routes/authRoute.js";
import productRouter from "./src/routes/productRoute.js";
import categoryRouter from "./src/routes/categoryRoute.js";
import paymentRouter from "./src/routes/paymentRoutes.js";
import orderRouter from "./src/routes/orderRoutes.js";
import { safepayWebhookController } from "./src/controller/paymentController.js";

const app = express();
const port = process.env.PORT || 8000;
app.use(cors());

let dbPromise;
app.use(async (req, res, next) => {
  try {
    if (!dbPromise) dbPromise = connectDB();
    await dbPromise;
    next();
  } catch (err) {
    dbPromise = undefined;
    next(err);
  }
});


app.post(
  "/api/webhooks/safepay",
  express.raw({ type: "application/json" }),
  safepayWebhookController
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use("/public", express.static(path.join(__dirname, "public")));

app.use("/api/auth", authRouter);
app.use("/api", userRouter);
app.use("/api", productRouter);
app.use("/api", categoryRouter);
app.use("/api", paymentRouter);
app.use("/api", orderRouter);

if (!process.env.VERCEL) {
  app.listen(port, async () => {
    console.log(`Server is running on port ${port}`);
    await connectDB();
  });
}

export default app;
