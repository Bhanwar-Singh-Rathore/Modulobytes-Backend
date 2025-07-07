import Application from "../models/jobApplication.js";
export const createApplication = async (req, res) => {
  try {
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

    if (!job || !name || !email || !phoneNo) {
      return res.status(400).json({ error: "Required fields are missing." });
    }

    const application = new Application({
      job,
      name,
      email,
      phoneNo,
      yearsofExperience,
      coverLetter,
      resumeLink,
      message,
    });

    await application.save();
    res
      .status(201)
      .json({ message: "Application submitted successfully.", application });
  } catch (error) {
    console.error("Error creating application:", error);
    res.status(500).json({ error: "Server error." });
  }
};

export const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().populate("job");
    res.status(200).json(applications);
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({ error: "Server error." });
  }
};
