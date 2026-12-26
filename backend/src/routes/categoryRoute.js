import express from "express";
import {
  createCategory,
  deleteCategory,
  fetchCategories,
  getCategory,
  updateCategory,
} from "../controller/categoryController.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const categoryRouter = express.Router();

categoryRouter.get("/categories", fetchCategories);
categoryRouter.post(
  "/category",
  authMiddleware,
  adminMiddleware,
  createCategory
);
categoryRouter.put(
  "/category/:id",
  authMiddleware,
  adminMiddleware,
  updateCategory
);
categoryRouter.get("/category/:id", authMiddleware, getCategory);
categoryRouter.delete(
  "/category/:id",
  authMiddleware,
  adminMiddleware,
  deleteCategory
);

export default categoryRouter;
