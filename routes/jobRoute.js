import express from "express";
import {
  addJob,
  getAllJobs,
  getJobById,
} from "../controllers/jobController.js";

const router = express.Router();

// Add sample jobs (run once)
router.post("/add", addJob);

// Get all jobs
router.get("/", getAllJobs);

// Get job by ID
router.get("/:id", getJobById);

export default router;
