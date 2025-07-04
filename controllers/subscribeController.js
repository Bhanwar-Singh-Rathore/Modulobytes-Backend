import SubscribeModel from "../models/subscribe.js";


export const addSubscription = async (req, res) => {
  try {
    const doc = await SubscribeModel.create({ email: req.body.email });
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    console.error("Subscribe error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllSubscriptions = async (req, res) => {
  try {
    const subs = await SubscribeModel.find().sort({ subscribeAt: -1 });
    res.status(200).json({ success: true, data: subs });
  } catch (err) {
    console.error("Error fetching subscriptions:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};