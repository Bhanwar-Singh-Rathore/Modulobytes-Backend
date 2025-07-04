import express from "express";
import authenticate from "../middleware/index.js";
import {
  CreateCompanyDetails,
  GetCompanyDetails,
  UpdateCompanyDetailsById,
} from "../controllers/companyDetailController.js";

const router = express.Router();

router.post("/companydetails", authenticate, CreateCompanyDetails);
router.get("/companydetails", GetCompanyDetails);
router.put(
  "/companydetails/:companyId",
  authenticate,
  UpdateCompanyDetailsById
);
export default router;
