import express from "express";

import {
  addSubscription,
  getAllSubscriptions,
  updateInterest,
} from "../controllers/subscribeController.js";
import authenticate from "../middleware/index.js";

const router = express.Router();

router.post("/subscribe", addSubscription);
router.put("/subscribe", updateInterest);

router.get("/subscribe",authenticate, getAllSubscriptions);

export default router;
