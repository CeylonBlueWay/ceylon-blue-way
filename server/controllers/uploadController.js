const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

// Upload a single image
const uploadSingleImage = (file) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "ceylon-blue-way/products",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          imageUrl: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    streamifier
      .createReadStream(file.buffer)
      .pipe(uploadStream);
  });
};

// Upload images (Single or Multiple)
const uploadImage = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one image.",
      });
    }

    const uploadedImages = await Promise.all(
      req.files.map((file) => uploadSingleImage(file))
    );

    res.status(200).json({
      success: true,
      message: "Images uploaded successfully.",
      count: uploadedImages.length,
      images: uploadedImages,
    });
  } catch (error) {
    console.error("Image upload error:", error.message);

    res.status(500).json({
      success: false,
      message: "Image upload failed.",
    });
  }
};

module.exports = { uploadImage };