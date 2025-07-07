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



export const updateLeadStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;


  const allowedStatuses = ['complete', 'incomplete'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Allowed values are: ${allowedStatuses.join(', ')}`,
    });
  }

  try {
    const updatedLead = await contact.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedLead) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job status updated successfully",
      data: updatedLead,
    });
  } catch (error) {
    console.error("Error updating job status:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
