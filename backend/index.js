import express from "express";
import "dotenv/config";
import cors from "cors";
import { connectDB } from "./src/config/db.config.js";
import userRouter from "./src/routes/userRoute.js";
import authRouter from "./src/routes/authRoute.js";
import productRouter from "./src/routes/productRoute.js";
import categoryRouter from "./src/routes/categoryRoute.js";
// import paymentRouter from "./src/routes/paymentRoutes.js";

const app = express();
const port = process.env.PORT || 8000;
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/public", express.static("public"));

app.use("/api/auth", authRouter);
app.use("/api", userRouter);
app.use("/api", productRouter);
app.use("/api", categoryRouter);
// app.use("/api", paymentRouter);

app.listen(port, async () => {
  console.log(`Server is running on port ${port}`);
  await connectDB();
});
