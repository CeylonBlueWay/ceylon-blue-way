const express = require("express");
const router = express.Router();

const {
  getProducts,
  getAllProductsAdmin,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const protectAdmin = require("../middleware/protectAdmin");

// Public routes
router.get("/", getProducts);
router.get("/admin", protectAdmin, getAllProductsAdmin);
router.get("/:id", getProductById);

// Admin protected routes
router.post("/", protectAdmin, createProduct);
router.put("/:id", protectAdmin, updateProduct);
router.delete("/:id", protectAdmin, deleteProduct);

module.exports = router;
