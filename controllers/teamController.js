// import Team from "../models/Team.js";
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
