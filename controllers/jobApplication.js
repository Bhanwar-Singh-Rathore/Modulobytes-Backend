import multer from "multer";
import Application from "../models/jobApplication.js";

const upload = multer({
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and Word documents are allowed"), false);
    }
  },
}).single("resumeFile");

export const createApplication = async (req, res) => {
  try {
    upload(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ message: err.message });
      }

      const {
        job,
        name,
        email,
        phoneNo,
        yearsofExperience,
        coverLetter,
        resumeLink,
        message,
      } = req.body;

      if (!job || !name?.trim() || !email?.trim() || !phoneNo?.trim()) {
        return res
          .status(400)
          .json({
            message: "Job, name, email, and phone number are required.",
          });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: "Invalid email format." });
      }
      if (!/^\+?[0-9\s-]{7,15}$/.test(phoneNo)) {
        return res
          .status(400)
          .json({ message: "Invalid phone number format." });
      }
      const existingApp = await Application.findOne({
        $or: [{ email: email.trim().toLowerCase() }, { phoneNo }],
      });

      if (existingApp) {
        return res.status(400).json({
          message:
            existingApp.email === email.trim().toLowerCase()
              ? "This email has already applied for a job."
              : "This phone number has already applied for a job.",
        });
      }

      let resumeFileData = null;
      if (req.file) {
        resumeFileData = {
          data: req.file.buffer,
          contentType: req.file.mimetype,
          fileName: req.file.originalname,
        };
      }

      const application = new Application({
        job,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phoneNo,
        yearsofExperience,
        coverLetter,
        resumeLink,
        resumeFile: resumeFileData,
        message,
      });

      try {
        await application.save();
        return res.status(201).json({
          message: "Application submitted successfully.",
          data: application,
        });
      } catch (saveError) {
        if (saveError.code === 11000) {
          return res.status(400).json({
            message:
              "Duplicate entry: this email or phone number already applied.",
          });
        }
        return res.status(500).json({
          message: "Error saving application.",
          error: saveError.message,
        });
      }
    });
  } catch (error) {
    console.error("Error creating application:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};


export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;


    if (!id) {
      return res.status(400).json({ message: "Application ID is required." });
    }
    if (!status) {
      return res.status(400).json({ message: "Status is required." });
    }

    const allowedStatuses = ["Pending", "In Review", "Shortlisted", "Rejected", "Hired"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status value. Allowed values: ${allowedStatuses.join(", ")}`,
      });
    }

 
    const updatedApplication = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedApplication) {
      return res.status(404).json({ message: "Application not found." });
    }
    res.status(200).json({
      message: "Application status updated successfully.",
      data: updatedApplication,
    });
  } catch (error) {
    console.error("Error updating application status:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const getAllApplications = async (req, res) => {
  try {
    const { jobId, status } = req.query;

    const filter = {};
    if (jobId) filter.job = jobId;
    if (status) filter.status = status;

    const applications = await Application.find(filter)
      .populate({
        path: "job",
        select: "title description company location",
      })
      .sort({ createdAt: -1 })
      .lean();

    if (applications.length === 0) {
      return res.status(404).json({
        message: "No applications found for the given criteria.",
        data: [],
      });
    }

    return res.status(200).json({
      message: "Applications fetched successfully.",
      count: applications.length,
      data: applications,
      filters: {
        jobId: jobId || null,
        status: status || null,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error while fetching applications.",
      error: error.message,
    });
  }
};

