import express from "express";
import multer from "multer";
import {
  createTeamMember,
  deleteTeamMember,
  getAllTeamMembers,
  updateTeamMember,
} from "../controllers/teamController.js";
import authenticate from "../middleware/index.js";

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

router.post("/team", upload.single("image"),authenticate, createTeamMember);
router.put('/team/:id', upload.single('image'),authenticate, updateTeamMember);
router.get("/team", getAllTeamMembers);
router.delete('/team/:id',authenticate, deleteTeamMember);


export default router;
