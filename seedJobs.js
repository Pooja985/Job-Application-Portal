import mongoose from "mongoose";
import dotenv from "dotenv";
import Job from "./models/Job.js";
import sampleJobs from "./data/sampleJobs.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedJobs = async () => {
  try {
    await connectDB();

    // Insert sample jobs
    await Job.insertMany(sampleJobs);
    console.log(" Sample jobs inserted successfully");

    process.exit();
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedJobs();
