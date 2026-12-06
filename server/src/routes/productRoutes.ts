import { Router } from "express";

import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";

import developmentOnly from "../middleware/developmentOnly";

const router = Router();

// Public product routes
router.get("/", getProducts);
router.get("/:id", getProduct);

// Development-only product management routes
router.post("/", developmentOnly, createProduct);
router.put("/:id", developmentOnly, updateProduct);
router.delete("/:id", developmentOnly, deleteProduct);

export default router;
