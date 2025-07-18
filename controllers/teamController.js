
import fs from "fs";
import Team from "../models/team.js";

export const createTeamMember = async (req, res) => {
  try {
    const { name, designation } = req.body;
    const file = req.file;

    if (!file || !name || !designation) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const base64Image = fs.readFileSync(file.path, { encoding: "base64" });
    const mimeType = file.mimetype;
    const fullBase64 = `data:${mimeType};base64,${base64Image}`;

    const newMember = new Team({
      image: fullBase64,
      name,
      designation,
    });

    await newMember.save();

    fs.unlinkSync(file.path);

    res.status(201).json({ message: "Team member created", data: newMember });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating team member", error: error.message });
  }
};

// Get all team members
export const getAllTeamMembers = async (req, res) => {
  try {
    const members = await Team.find();
    res.status(200).json(members);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching members", error: error.message });
  }
};



export const updateTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, designation } = req.body;
    const file = req.file;

    if (!id || (!name && !designation && !file)) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    const updateData = {};

    if (name) updateData.name = name;
    if (designation) updateData.designation = designation;

    if (file) {
      const base64Image = fs.readFileSync(file.path, { encoding: "base64" });
      const mimeType = file.mimetype;
      const fullBase64 = `data:${mimeType};base64,${base64Image}`;
      updateData.image = fullBase64;

      // Remove temp uploaded file
      fs.unlinkSync(file.path);
    }

    const updatedMember = await Team.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedMember) {
      return res.status(404).json({ message: "Team member not found" });
    }

    res.status(200).json({ message: "Team member updated", data: updatedMember });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating team member", error: error.message });
  }
};

export const deleteTeamMember = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedMember = await Team.findByIdAndDelete(id);

    if (!deletedMember) {
      return res.status(404).json({ message: "Team member not found" });
    }

    res.status(200).json({ message: "Team member deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting team member",
      error: error.message,
    });
  }
};