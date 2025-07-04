import contact from "../models/contact.js";

export const submitContactForm = async (req, res) => {
  const contactData = req.body;
  try {
    await contact.create({ ...contactData });
    res.status(200).json({
      success: true,
      message: "Success",
    });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getLeads = async (req, res) => {
  const contactData = req.body;
  try {
    const data=await contact.find();
    res.status(200).json({
      success: true,
      data:data,
      message: "Success",
    });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

