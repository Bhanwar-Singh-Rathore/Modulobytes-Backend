import Team from "../models/team.js";

export const createTeamMember = async (req, res) => {
  try {
    const { name, designation, bio, email, phone, socialLinks } = req.body;
    const file = req.file;

    if (!file || !name?.trim() || !designation?.trim()) {
      return res.status(400).json({ message: "Name, designation, and image are required." });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    if (phone && !/^\+?[0-9\s-]{7,15}$/.test(phone)) {
      return res.status(400).json({ message: "Invalid phone number format." });
    }
    const base64Image = file.buffer.toString("base64");
    const mimeType = file.mimetype;
    const fullBase64 = `data:${mimeType};base64,${base64Image}`;
    let parsedSocialLinks = {};
    if (socialLinks) {
      try {
        parsedSocialLinks = JSON.parse(socialLinks);
      } catch {
        return res.status(400).json({ message: "Invalid socialLinks format. Must be JSON." });
      }
    }

    const newMember = new Team({
      image: fullBase64,
      name: name.trim(),
      designation: designation.trim(),
      bio,
      email,
      phone,
      socialLinks: parsedSocialLinks,
    });

    await newMember.save();

    res.status(201).json({ message: "Team member created successfully", data: newMember });
  } catch (error) {
    res.status(500).json({ message: "Error creating team member", error: error.message });
  }
};

export const getAllTeamMembers = async (req, res) => {
  try {
    const members = await Team.find().sort({ createdAt: -1 });
    res.status(200).json({ message: "Team members fetched successfully", data: members });
  } catch (error) {
    res.status(500).json({ message: "Error fetching team members", error: error.message });
  }
};


export const updateTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, designation, bio, email, phone, socialLinks } = req.body;
    const file = req.file;

    if (!id) {
      return res.status(400).json({ message: "Team member ID is required." });
    }

    const updateData = {};
    updateData.name = name?.trim() || "";
    updateData.designation = designation?.trim() || "";
    updateData.bio = bio || "";
    updateData.email = email || "";
    updateData.phone = phone || "";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    if (phone && !/^\+?[0-9\s-]{7,15}$/.test(phone)) {
      return res.status(400).json({ message: "Invalid phone number format." });
    }
    if (socialLinks) {
      try {
        updateData.socialLinks = JSON.parse(socialLinks);
      } catch {
        return res.status(400).json({ message: "Invalid socialLinks format. Must be JSON." });
      }
    } else {
      updateData.socialLinks = [];
    }

    if (file) {
      const base64Image = file.buffer.toString("base64");
      const mimeType = file.mimetype;
      updateData.image = `data:${mimeType};base64,${base64Image}`;
    }
    const updatedMember = await Team.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedMember) {
      return res.status(404).json({ message: "Team member not found." });
    }

    res.status(200).json({
      message: "Team member updated successfully",
      data: updatedMember,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating team member",
      error: error.message,
    });
  }
};


export const deleteTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Team member ID is required." });

    const deletedMember = await Team.findByIdAndDelete(id);

    if (!deletedMember) {
      return res.status(404).json({ message: "Team member not found." });
    }

    res.status(200).json({ message: "Team member deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Error deleting team member", error: error.message });
  }
};
