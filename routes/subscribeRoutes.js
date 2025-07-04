import express from "express";

import {
  addSubscription,
  getAllSubscriptions,
} from "../controllers/subscribeController.js";

const router = express.Router();

router.post("/subscribe", addSubscription);

router.get("/subscribe", getAllSubscriptions);



export default router;
