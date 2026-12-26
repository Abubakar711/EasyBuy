import express from "express";
import multer from "multer";
import {
  createUser,
  deleteUser,
  fetchUsers,
  getUser,
  updateUser,
} from "../controller/userController.js";
import { uploadImage } from "../middleware/uploadMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";

const userRouter = express.Router();

userRouter.get("/users", authMiddleware, adminMiddleware, fetchUsers);
userRouter.post(
  "/user",
  authMiddleware,
  adminMiddleware,
  uploadImage.single("image"),
  createUser
);
userRouter.put("/user/:id", authMiddleware, adminMiddleware, updateUser);
userRouter.get("/user/:id", authMiddleware, adminMiddleware, getUser);
userRouter.delete("/user/:id", authMiddleware, adminMiddleware, deleteUser);

export default userRouter;
