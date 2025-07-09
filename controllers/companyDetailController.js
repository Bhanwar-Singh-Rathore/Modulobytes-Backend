import AuthId from "../middleware/AuhtId.js";
import CompanyDetail from "../models/compnayDetails.js";

export const CreateCompanyDetails = async (req, res) => {
  const user_id = AuthId(req);
  if (!user_id) {
    return res.status(401).json({
      message: "Unauthorized or invalid token",
      success: false,
    });
  }
  const companyData = req.body;
  try {
    const existingCompany = await CompanyDetail.find();
    if (existingCompany) {
      return res.status(400).json({
        message: "Company details already created",
        success: false,
      });
    }
    const company = await CompanyDetail.create({
      user_id,
      ...companyData,
    });

    res.status(201).json({
      message: "Company details created successfully",
      success: true,
      data: company,
    });
  } catch (err) {
    console.error("Error creating company details:", err);
    res.status(500).json({
      message: "Server error while creating company details",
      success: false,
    });
  }
};

export const GetCompanyDetails = async (req, res) => {
  try {
    const companyDetails = await CompanyDetail.find();

    if (!companyDetails) {
      return res.status(404).json({
        message: "Company details not found",
        success: false,
      });
    }
    res.status(200).json({
      message: "Company details fetched successfully",
      success: true,
      data: companyDetails,
    });
  } catch (error) {
    console.error("Error fetching company details:", error);
    res.status(500).json({
      message: "Server error while fetching company details",
      success: false,
    });
  }
};


export const UpdateCompanyDetailsById = async (req, res) => {
  const { companyId } = req.params;
  const updatedData = req.body;

  try {
    // Ensure socialLinks is properly formatted
    if (updatedData.socialLinks) {
      updatedData.socialLinks = updatedData.socialLinks.filter(link => 
        link.url && link.url.trim() !== ''
      );
    }

    const updatedCompany = await CompanyDetail.findByIdAndUpdate(
      companyId,
      { $set: updatedData },
      { new: true, runValidators: true }
    );

    if (!updatedCompany) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Company details updated successfully",
      success: true,
      data: updatedCompany,
    });
  } catch (error) {
    console.error("Error updating company details:", error);
    res.status(500).json({
      message: "Server error while updating company details",
      success: false,
    });
  }
};