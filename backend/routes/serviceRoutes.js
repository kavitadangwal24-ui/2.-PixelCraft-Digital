
import express from "express";

import {
  getServices,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.get("/", getServices);

// Protected admin routes
router.post("/", protect, createService);
router.put("/:id", protect, updateService);
router.delete("/:id", protect, deleteService);

export default router;
