
import { Request, Response } from "express";
import mongoose from "mongoose";
import Product from "../models/Product";

// Generate a URL-friendly product slug.
const generateSlug = (name: string): string => {
  const base = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return base || "product";
};

// GET /api/products
// Retrieve products with search, filters, sorting and pagination.
export const getProducts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(
      50,
      Math.max(1, Number(req.query.limit) || 12)
    );

    const skip = (page - 1) * limit;

    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : "";

    const category =
      typeof req.query.category === "string"
        ? req.query.category.trim().toLowerCase()
        : "";

    const condition =
      typeof req.query.condition === "string"
        ? req.query.condition.trim()
        : "";

    const sort =
      typeof req.query.sort === "string"
        ? req.query.sort
        : "newest";

    const filter: Record<string, unknown> = {
      isAvailable: true,
      stock: { $gt: 0 },
    };

    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
        { category: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (condition) {
      filter.condition = condition;
    }

    const sortOptions: Record<
      string,
      Record<string, 1 | -1>
    > = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      "price-low": { priceFils: 1 },
      "price-high": { priceFils: -1 },
    };

    const selectedSort =
      sortOptions[sort] || sortOptions.newest;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(selectedSort)
        .skip(skip)
        .limit(limit)
        .lean(),

      Product.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve products",
    });
  }
};

// GET /api/products/:id
// Retrieve one product by MongoDB ID or slug.
export const getProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const identifier = req.params.id;

    const product = mongoose.isValidObjectId(identifier)
      ? await Product.findById(identifier)
      : await Product.findOne({ slug: identifier });

    if (!product || product.stock <= 0 || !product.isAvailable) {
      res.status(404).json({
        success: false,
        message: "Product not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Get product error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve product",
    });
  }
};

// POST /api/products
// Create a new product.
export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      name,
      description,
      priceFils,
      category,
      size,
      condition,
      images,
      stock,
      isFeatured,
    } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      !category.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Name, description and category are required",
      });
      return;
    }

    if (
      typeof priceFils !== "number" ||
      !Number.isSafeInteger(priceFils) ||
      priceFils < 0
    ) {
      res.status(400).json({
        success: false,
        message: "priceFils must be a non-negative whole number",
      });
      return;
    }

    const finalStock = stock === undefined ? 1 : stock;

    if (
      typeof finalStock !== "number" ||
      !Number.isSafeInteger(finalStock) ||
      finalStock < 0
    ) {
      res.status(400).json({
        success: false,
        message: "Stock must be a non-negative whole number",
      });
      return;
    }

    if (
      condition !== undefined &&
      !["new", "like-new", "good", "fair"].includes(condition)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid product condition",
      });
      return;
    }

    if (
      images !== undefined &&
      (!Array.isArray(images) || images.length > 10 ||
        !images.every((image) => typeof image === "string"))
    ) {
      res.status(400).json({
        success: false,
        message: "Images must be an array of up to 10 URLs",
      });
      return;
    }

    const slug = generateSlug(name);

    const product = await Product.create({
      name: name.trim(),
      slug,
      description: description.trim(),
      priceFils,
      category: category.trim().toLowerCase(),
      size: typeof size === "string" ? size.trim() : "",
      condition: condition || "good",
      images: images || [],
      stock: finalStock,
      isAvailable: finalStock > 0,
      isFeatured: isFeatured === true,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    if (
      error instanceof mongoose.Error.ValidationError ||
      (error as { code?: number }).code === 11000
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid product data or duplicate product slug",
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
};

// PUT /api/products/:id
// Update an existing product.
export const updateProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
      return;
    }

    const allowedFields = [
      "name",
      "description",
      "priceFils",
      "category",
      "size",
      "condition",
      "images",
      "stock",
      "isFeatured",
    ];

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      res.status(400).json({
        success: false,
        message: "No valid product fields provided",
      });
      return;
    }

    if (
      updates.priceFils !== undefined &&
      (typeof updates.priceFils !== "number" ||
        !Number.isSafeInteger(updates.priceFils) ||
        updates.priceFils < 0)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid product price",
      });
      return;
    }

    if (
      updates.stock !== undefined &&
      (typeof updates.stock !== "number" ||
        !Number.isSafeInteger(updates.stock) ||
        updates.stock < 0)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid product stock",
      });
      return;
    }

    if (
      updates.condition !== undefined &&
      !["new", "like-new", "good", "fair"].includes(
        updates.condition as string
      )
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid product condition",
      });
      return;
    }

    if (
      updates.images !== undefined &&
      (!Array.isArray(updates.images) ||
        updates.images.length > 10 ||
        !updates.images.every(
          (image) => typeof image === "string"
        ))
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid product images",
      });
      return;
    }

    if (updates.name !== undefined) {
      if (
        typeof updates.name !== "string" ||
        !updates.name.trim()
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid product name",
        });
        return;
      }

      updates.name = updates.name.trim();
      updates.slug = generateSlug(updates.name as string);
    }

    if (updates.description !== undefined) {
      if (
        typeof updates.description !== "string" ||
        !updates.description.trim()
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid product description",
        });
        return;
      }

      updates.description = updates.description.trim();
    }

    if (updates.category !== undefined) {
      if (
        typeof updates.category !== "string" ||
        !updates.category.trim()
      ) {
        res.status(400).json({
          success: false,
          message: "Invalid product category",
        });
        return;
      }

      updates.category = updates.category.trim().toLowerCase();
    }

    if (updates.size !== undefined &&
      typeof updates.size !== "string") {
      res.status(400).json({
        success: false,
        message: "Invalid product size",
      });
      return;
    }

    const product = await Product.findById(id);

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product not found",
      });
      return;
    }

    product.set(updates);

    if (updates.stock !== undefined) {
      product.isAvailable = (updates.stock as number) > 0;
    }

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);

    if (
      error instanceof mongoose.Error.ValidationError ||
      (error as { code?: number }).code === 11000
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid product data or duplicate slug",
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
};

// DELETE /api/products/:id
// Delete a product.
export const deleteProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
      return;
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
};
