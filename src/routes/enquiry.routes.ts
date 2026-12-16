
import { Router } from "express";

import {
  createEnquiry,
  getAllEnquiries,
  getEnquiryById,
  deleteEnquiry,
} from "../controllers/enquiry.controller";

import { verifyAdmin } from "../middlewares/admin-auth.middleware";

const router = Router();

// Public route: anyone can submit an enquiry
router.post("/", createEnquiry);
router.post("/submit", createEnquiry);

// Admin-only routes
router.get("/", verifyAdmin, getAllEnquiries);
router.get("/:id", verifyAdmin, getEnquiryById);
router.delete("/:id", verifyAdmin, deleteEnquiry);

export default router;
