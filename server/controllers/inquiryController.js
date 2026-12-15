const Inquiry = require("../models/Inquiry");

// Create new inquiry (Public)
const createInquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      company,
      country,
      phone,
      product,
      quantity,
      message,
    } = req.body;

    const inquiry = await Inquiry.create({
      name,
      email,
      company,
      country,
      phone,
      product,
      quantity,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
      inquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all inquiries (Admin)
const getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find()
      .populate("product", "name category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update inquiry status (Admin)
const updateInquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inquiry status updated successfully.",
      inquiry,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
};