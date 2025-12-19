import Job from "../models/Job.js";

// ================= ADD JOB ================= //
export const addJob = async (req, res) => {
  try {
    const { title, company, location, description } = req.body;

    // Validate input
    if (!title || !company || !location || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check for existing job
    const existingJob = await Job.findOne({ title, company });
    if (existingJob) {
      return res.status(400).json({
        success: false,
        message: "Job already exists",
      });
    }

    // Create job
    const job = await Job.create({
      title,
      company,
      location,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Job added successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add job",
      error: error.message,
    });
  }
};

// ================= GET ALL JOBS ================= //
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs",
      error: error.message,
    });
  }
};

// ================= GET SINGLE JOB ================= //
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch job",
      error: error.message,
    });
  }
};
