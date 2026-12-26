import Product from "../model/productModel.js";
import fs, { existsSync } from "fs";
import path from "path";

export const fetchProducts = async (req, res) => {
  try {
    const products = await Product.find().populate({
      path: "categoryId",
      select: "name description",
    });
    res.status(200).json({
      status: true,
      data: products,
    });
  } catch (err) {
    res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, brandId, price, categoryId, stock, isActive } =
      req.body;

    if (!name || !description || !price || !categoryId || !stock) {
      return res.status(400).json({
        status: false,
        message:
          "Missing required fields: name, description, price, categoryId, stock",
      });
    }

    const getProduct = await Product.findOne({ name });

    if (getProduct) {
      return res.status(400).json({
        status: false,
        message: "Product already exists",
      });
    }

    const images = req.files
      ? req.files.map((file) => `public/uploads/images/${file.filename}`)
      : [];

    await Product.create({
      name,
      description,
      brandId,
      price,
      categoryId,
      image: images,
      stock,
      isActive,
    });

    res.status(201).json({
      status: true,
      message: "Product created successfully",
    });
  } catch (err) {
    res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const getProduct = await Product.findOne({ _id: id });

    if (!getProduct) {
      return res.status(400).json({
        status: false,
        message: "Product not found",
      });
    }

    const updateData = {};

    if (req.body.name) updateData.name = req.body.name;
    if (req.body.description) updateData.description = req.body.description;
    if (req.body.brandId) updateData.brandId = req.body.brandId;
    if (req.body.price) updateData.price = req.body.price;
    if (req.body.categoryId) updateData.categoryId = req.body.categoryId;
    if (req.body.stock) updateData.stock = req.body.stock;
    if (req.body.isActive !== undefined)
      updateData.isActive = req.body.isActive;

    let finalImages = Array.isArray(getProduct.image)
      ? [...getProduct.image]
      : [];
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(
        (file) => `public/uploads/images/${file.filename}`
      );
      finalImages = finalImages.concat(newImages);
      updateData.image = finalImages;
    }
    await Product.updateOne({ _id: id }, { $set: updateData });

    res.status(200).json({
      status: true,
      message: "Product updated successfully",
    });
  } catch (err) {
    res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};

export const getProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const getProduct = await Product.findOne({ _id: id });

    if (!getProduct) {
      return res.status(400).json({
        status: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      status: true,
      data: getProduct,
    });
  } catch (err) {
    return res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const getProduct = await Product.findOne({ _id: id });

    if (!getProduct) {
      return res.status(400).json({
        status: false,
        message: "Product not found",
      });
    }
    const imagesError = [];
    const productImages = getProduct.image;
    if (productImages && productImages.length > 0) {
      productImages.forEach((imgPath) => {
        const absolutePath = path.join(process.cwd(), "public", imgPath);
        try {
          if (existsSync(absolutePath)) {
            fs.unlinkSync(absolutePath);
          }
        } catch (err) {
          imagesError.push(`Failed to delete file: ${absolutePath}`);
        }
      });
    }

    if (imagesError.length > 0) {
      return res.status(400).json({
        status: false,
        message: "Some images could not deleted",
        error: imagesError,
      });
    }

    await Product.deleteOne({ _id: id });

    return res.status(200).json({
      status: true,
      message: "Product deleted successfully",
    });
  } catch (err) {
    return res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};

export const deleteImages = async (req, res) => {
  try {
    const id = req.params.id;
    const images = req.body.images;

    const getProduct = await Product.findOne({ _id: id });

    if (!getProduct) {
      return res.status(400).json({
        status: false,
        message: "Product not found",
      });
    }
    if (!Array.isArray(images) || images.length === 0) {
      return res.status(400).json({
        status: false,
        message: "Please provide the images url",
      });
    }
    const imagesError = [];
    const productImages = getProduct.image;
    const filteredImages = productImages.filter((img) => !images.includes(img));
    images.forEach((imgPath) => {
      const absolutePath = path.join(process.cwd(), "public", imgPath);
      try {
        if (existsSync(absolutePath)) {
          fs.unlinkSync(absolutePath);
        }
      } catch (err) {
        imagesError.push(`Failed to delete file: ${absolutePath}`);
      }
    });

    if (imagesError.length > 0) {
      return res.status(400).json({
        status: false,
        message: "Some images could not deleted",
        error: imagesError,
      });
    }
    await Product.findByIdAndUpdate({ _id: id }, { image: filteredImages });
    return res.status(200).json({
      status: true,
      message: "Images removed successfully",
    });
  } catch (err) {
    return res.status(400).json({
      status: false,
      message: err.message || "Something went wrong",
    });
  }
};
