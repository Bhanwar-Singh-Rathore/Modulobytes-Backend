import express from "express";
import {
  getLeads,
  submitContactForm,
  updateLeadStatus,
} from "../controllers/contactController.js";
import authenticate from "../middleware/index.js";

const router = express.Router();

router.post("/contact", submitContactForm);
router.get("/contact",authenticate, getLeads);
router.put("/contact/:id/status",authenticate, updateLeadStatus);

export default router;
