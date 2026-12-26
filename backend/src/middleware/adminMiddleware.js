export const adminMiddleware = (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access Denied!" });
    }
    next();
  } catch (e) {
    res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};
