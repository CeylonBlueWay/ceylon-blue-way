const express = require("express");
const router = express.Router();

const protectAdmin = require("../middleware/protectAdmin");
const upload = require("../middleware/uploadMiddleware");
const { uploadImage } = require("../controllers/uploadController");

// Admin image upload route
router.post(
  "/",
  protectAdmin,
  upload.array("images", 5), // Allow up to 5 images
  uploadImage
);

module.exports = router;