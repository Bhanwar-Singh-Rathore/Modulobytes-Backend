import multer from "multer";
import Application from "../models/jobApplication.js";

const upload = multer({
  limits: {
    fileSize: 5 * 1024 * 1024, 
  },
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "application/pdf" ||
      file.mimetype === "application/msword" ||
      file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and Word documents are allowed"), false);
    }
  },
}).single("resumeFile");
// export const createApplication = async (req, res) => {
//   try {
//     const {
//       job,
//       name,
//       email,
//       phoneNo,
//       yearsofExperience,
//       coverLetter,
//       resumeLink,
        
//       message,
//     } = req.body;

//     if (!job || !name || !email || !phoneNo) {
//       return res.status(400).json({ error: "Required fields are missing." });
//     }

//     const application = new Application({
//       job,
//       name,
//       email,
//       phoneNo,
//       yearsofExperience,
//       coverLetter,
//       resumeLink,
//       message,
//     });

//     await application.save();
//     res
//       .status(201)
//       .json({ message: "Application submitted successfully.", application });
//   } catch (error) {
//     console.error("Error creating application:", error);
//     res.status(500).json({ error: "Server error." });
//   }
// };


export const createApplication = async (req, res) => {
  try {
    // Handle file upload first
    upload(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ error: err.message });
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

      if (!job || !name || !email || !phoneNo) {
        return res.status(400).json({ error: "Required fields are missing." });
      }

      // Prepare resume file data if uploaded
      let resumeFileData = null;
      if (req.file) {
        resumeFileData = {
          data: req.file.buffer, // Binary data
          contentType: req.file.mimetype,
          fileName: req.file.originalname,
        };
      }

      const application = new Application({
        job,
        name,
        email,
        phoneNo,
        yearsofExperience,
        coverLetter,
        resumeLink,
        resumeFile: resumeFileData,
        message,
      });

      await application.save();
      res.status(201).json({
        message: "Application submitted successfully.",
        application,
      });
    });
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
