import express from "express";

import {
  addSubscription,
  getAllSubscriptions,
  updateInterest,
} from "../controllers/subscribeController.js";

const router = express.Router();

router.post("/subscribe", addSubscription);
router.put("/subscribe", updateInterest);

router.get("/subscribe", getAllSubscriptions);

export default router;
