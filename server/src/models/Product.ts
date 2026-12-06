
import mongoose, { InferSchemaType } from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 150,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
      maxlength: 5000,
    },

    // Store money in fils, not floating-point AED.
    // Example: AED 120.00 = 12000 fils.
    priceFils: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Price must be a whole number of fils",
      },
    },

    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
      lowercase: true,
    },

    size: {
      type: String,
      trim: true,
      default: "",
    },

    condition: {
      type: String,
      enum: ["new", "like-new", "good", "fair"],
      default: "good",
      required: true,
    },

    images: {
      type: [String],
      default: [],
      validate: {
        validator: (images: string[]) =>
          images.length <= 10 &&
          images.every((image) => {
            try {
              const url = new URL(image);
              return ["http:", "https:"].includes(url.protocol);
            } catch {
              return false;
            }
          }),
        message: "Images must be valid HTTP or HTTPS URLs (maximum 10)",
      },
    },

    stock: {
      type: Number,
      required: true,
      default: 1,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Stock must be a whole number",
      },
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Useful indexes for product filtering and sorting.
productSchema.index({ category: 1, createdAt: -1 });
productSchema.index({ priceFils: 1 });
productSchema.index({ isAvailable: 1, createdAt: -1 });

export type ProductType = InferSchemaType<typeof productSchema>;

const Product =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);

export default Product;
