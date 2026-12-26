import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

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
