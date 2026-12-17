
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Ceylon Tea & Beverage Products",
        "Ceylon Cinnamon Products",
        "Spices & Agricultural Products",
        "Coconut-Based Products",
        "Food & Food Ingredients",
        "Apparel & Textile Products",
        "Rubber & Industrial Products",
        "Packaging Materials",
        "Handicrafts & Lifestyle Products",
        "Herbal Products",
        "Other Products Based on Buyer Requirements",
      ],
    },

    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },

    gallery: {
      type: [String],
      default: [],
    },

    specifications: [
      {
        label: {
          type: String,
          trim: true,
        },
        value: {
          type: String,
          trim: true,
        },
      },
    ],

    minimumOrderQuantity: {
      type: String,
      default: "",
      validate: {
        validator(value) {
          if (!value) return true;
          const match = String(value).trim().match(/^([0-9]+(?:\.[0-9]+)?)\s*Kg$/i);
          return Boolean(match && Number(match[1]) > 0);
        },
        message: "Minimum Order Quantity must be greater than 0 Kg.",
      },
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);
