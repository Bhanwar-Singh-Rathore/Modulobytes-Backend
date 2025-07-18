import express from "express";
import multer from "multer";
import {
  createTeamMember,
  getAllTeamMembers,
  updateTeamMember,
} from "../controllers/teamController.js";

const upload = multer({ dest: "uploads/" });

const router = express.Router();

router.post("/team", upload.single("image"), createTeamMember);
router.put('/team/:id', upload.single('image'), updateTeamMember);
router.get("/team", getAllTeamMembers);

export default router;
