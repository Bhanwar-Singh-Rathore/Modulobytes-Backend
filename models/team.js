import mongoose from "../db/index.js";

const TeamSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  designation: {
    type: String,
    required: true,
  },
});

const Team = mongoose.model("Team", TeamSchema);
export default Team;
