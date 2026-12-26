import Brand from "../model/brandModel.js";

export const getBrandById = async (req, res) => {
  try {
    const { id } = req.params;
    const brand = await Brand.findById(id);
    if (!brand) {
      return res.status(404).json({
        status: false,
        message: "brand not found",
      });
    }

    res.status(200).json({
      status: true,
      data: brand,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "internal server error",
    });
  }
};

export const getBrandByName = async (req, res) => {
  const name = req.params.name;
  const brand = await Brand.findOne({ name: { $regex: name } });
  if (!brand) {
    return res.status(404).json({
      status: false,
      message: "brand not found",
    });
  }

  res.status(200).json({
    status: true,
    data: brand,
  });
};

export const getBrands = async (req, res) => {
  try {
    const brands = await Brand.find();
    res.status(200).json({
      status: true,
      data: brands,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "internal server error",
    });
  }
};

export const createBrand = async (req, res) => {
  try {
    const brand = await Brand.create(req.body);
    res.status(200).json({
      status: true,
      data: brand,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "internal server error",
    });
  }
};

export const deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const brand = await Brand.findByIdAndDelete(id);
    if (!brand) {
      res.status(400).json({
        status: false,
        message: "brand you want to delete does not exists!",
      });
    }
    res.status(200).json({
      status: true,
      data: "brand deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "internal server error",
    });
  }
};

export const updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const brand = await Brand.findByIdAndUpdate(id, req.body, { new: true });

    if (!brand) {
      return res.status(404).json({
        status: false,
        message: "brand not found",
      });
    }

    res.status(200).json({
      status: true,
      message: "brand updated successfully",
      data: brand,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
