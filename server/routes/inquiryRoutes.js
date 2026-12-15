const express = require("express");
const router = express.Router();

const {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
} = require("../controllers/inquiryController");

const protectAdmin = require("../middleware/protectAdmin");

// Public - Submit inquiry
router.post("/", createInquiry);

// Admin - Get all inquiries
router.get("/", protectAdmin, getInquiries);

// Admin - Update inquiry status
router.put("/:id", protectAdmin, updateInquiryStatus);

module.exports = router;