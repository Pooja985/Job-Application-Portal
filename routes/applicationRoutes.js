import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import {
  applyJob,
  myApplications,
} from "../controllers/applicationController.js";

const router = express.Router();

// Apply for job (with resume)
router.post("/apply", authMiddleware, upload.single("resume"), applyJob);

// View my applications
router.get("/my-applications", authMiddleware, myApplications);

export default router;
