import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

export const register = async (req, res) => {
  try {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const email =
      typeof req.body?.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body?.password === "string" ? req.body.password : "";

    if (!name || !email || !password) {
      return res.status(400).json({
        status: false,
        message: "Name, email, and password are required",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Please enter a valid email address",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: false,
        message: "Password must be at least 8 characters",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        status: false,
        message: "An account with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
    });

    return res.status(201).json({
      status: true,
      message: "Your account has been created. Please log in.",
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        status: false,
        message: "An account with this email already exists",
      });
    }

    return res.status(500).json({
      status: false,
      message: err.message || "Unable to create your account",
    });
  }
};

export const login = async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password;

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isMatch = bcrypt.compareSync(password, user?.password);

    if (!isMatch) {
      throw new Error("Invalid email or password");
    }

    const userData = {
      id: user?._id,
      email: user?.email,
      name: user?.name,
    };

    const token = jwt.sign(userData, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.status(200).json({
      status: true,
      data: {
        token,
        user: userData,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};
