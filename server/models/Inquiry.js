const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: [2, "Name must contain at least 2 characters."],
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address."],
    },
    company: {
      type: String,
      default: "",
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
      validate: {
        validator(value) {
          return !value || /^[+\d][\d\s()-]{6,19}$/.test(value);
        },
        message: "Please enter a valid phone number.",
      },
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator(value) {
          const match = String(value).trim().match(/^([0-9]+(?:\.[0-9]+)?)\s*Kg$/i);
          return Boolean(match && Number(match[1]) > 0);
        },
        message: "Quantity must be greater than 0 Kg.",
      },
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Completed"],
      default: "New",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);