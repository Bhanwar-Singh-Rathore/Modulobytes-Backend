import express from "express";
import {
  getLeads,
  submitContactForm,
  updateLeadStatus,
} from "../controllers/contactController.js";

const router = express.Router();

router.post("/contact", submitContactForm);
router.get("/contact", getLeads);
router.put("/contact/:id/status", updateLeadStatus);

export default router;
