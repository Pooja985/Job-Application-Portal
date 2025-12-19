import Application from "../models/Application.js";

// ================= APPLY FOR JOB ================= //
export const applyJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required",
      });
    }

    if (!req.user?.applicantName || !req.user?.applicantEmail) {
      return res.status(400).json({
        success: false,
        message: "User name or email missing",
      });
    }

    const application = await Application.create({
      jobId,
      resumeLink: req.file.path,
      applicantName: req.user.applicantName,
      applicantEmail: req.user.applicantEmail,
    });

    res.status(201).json({
      success: true,
      message: "Job applied successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to apply for job",
      error: error.message,
    });
  }
};

// ================= VIEW MY APPLICATIONS ================= //
export const myApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicantEmail: req.user.applicantEmail,
    })
      .populate("jobId", "title company location")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
};
