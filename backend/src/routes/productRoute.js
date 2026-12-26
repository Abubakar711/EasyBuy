import express from "express";
import {
  createProduct,
  deleteImages,
  deleteProduct,
  fetchProducts,
  getProduct,
  updateProduct,
} from "../controller/productController.js";
import { uploadImage } from "../middleware/uploadMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const productRouter = express.Router();

productRouter.get("/products", fetchProducts);
productRouter.post(
  "/product",
  authMiddleware,
  adminMiddleware,
  uploadImage.array("images", 10),
  createProduct
);
productRouter.put(
  "/product/:id",
  authMiddleware,
  adminMiddleware,
  uploadImage.array("images", 10),
  updateProduct
);
productRouter.get("/product/:id", getProduct);
productRouter.delete(
  "/product/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);
productRouter.delete(
  "/product/:id/images",
  authMiddleware,
  adminMiddleware,
  deleteImages
);

export default productRouter;
