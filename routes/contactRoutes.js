import express from "express";
import {
  getLeads,
  submitContactForm,
} from "../controllers/contactController.js";

const router = express.Router();

router.post("/contact", submitContactForm);
router.get("/contact", getLeads);

export default router;
