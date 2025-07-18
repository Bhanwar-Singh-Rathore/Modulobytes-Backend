import express from "express";
import multer from "multer";
import {
  createTeamMember,
  deleteTeamMember,
  getAllTeamMembers,
  updateTeamMember,
} from "../controllers/teamController.js";

const upload = multer({ dest: "uploads/" });

const router = express.Router();

router.post("/team", upload.single("image"), createTeamMember);
router.put('/team/:id', upload.single('image'), updateTeamMember);
router.get("/team", getAllTeamMembers);
router.delete('/team/:id', deleteTeamMember);


export default router;
