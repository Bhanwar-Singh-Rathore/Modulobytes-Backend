// routes/jobRoutes.js
import express from "express";
import {
  CreateJobs,
  getAllJobs,
  updateJob,
} from "../controllers/jobController.js";
import authenticate from "../middleware/index.js";

const router = express.Router();

router.put("/jobs/:id", authenticate, updateJob);
router.get("/jobs", getAllJobs);
router.post("/jobs", authenticate, CreateJobs);

export default router;
