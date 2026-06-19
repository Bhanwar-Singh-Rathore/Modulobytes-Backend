import AuthId from "../middleware/AuhtId.js";
import Job from "../models/job.js";

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "active" });
    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
export const getAllJobsAdmin = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });;
    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
export const CreateJobs = async (req, res) => {
  const jobData = req.body;
  const user_id = await AuthId(req);
  try {
    const create = await Job.create({
      ...jobData,
      User_id: user_id,
    });
    res.status(200).json({
      success: true,
      data: create,
    });
  } catch (error) {
    console.error("Error Crearting job:", error);
    res.status(500).json({ success: false, message: "Please try Again Later" });
  }
};

export const updateJob = async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  const updatedJob = await Job.findByIdAndUpdate(id, updatedData, {
    new: true,
    runValidators: true,
  });

  if (!updatedJob) {
    return res.status(404).json({
      success: false,
      message: "Job not found",
    });
  }

  res.status(200).json({
    success: true,
    data: updatedJob,
  });
};
