import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/uploads/images");
  },
  filename: function (req, file, cb) {
    const preSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const fileName = preSuffix + "-" + file.originalname;
    cb(null, fileName);
  },
});

export const uploadImage = multer({ storage });
