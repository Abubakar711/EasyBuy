import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const authToken = req?.headers?.authorization;

    if (!authToken?.startsWith("Bearer")) {
      throw new Error("Unauthorized");
    }

    const token = authToken?.split(" ")?.[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded?.id) {
      throw new Error("Unauthorized");
    }

    const user = await User.findById(decoded?.id);
    if (!user) {
      throw new Error("User not found");
    }

    req.user = {
      id: String(user._id),
      role: user?.role,
    };

    next();
  } catch (err) {
    res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};
