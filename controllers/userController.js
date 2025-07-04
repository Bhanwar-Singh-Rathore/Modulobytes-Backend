import User from "../models/user.js";
import jwt from "jsonwebtoken";

const jwt_secret = "modulobytest@123seeYouSoon";

export const signup = async (req, res) => {
  const { email, password, name } = req.body;

  try {
    const userFound = await User.findOne({ email });

    if (userFound) {
      return res.status(409).json({
        message: "Account already exists",
      });
    }

    const createUser = await User.create({ email, password, name });

    const token = jwt.sign(
      { email: createUser.email, id: createUser._id },
      jwt_secret,
      {
        expiresIn: "7d",
      }
    );

    res.status(201).json({
      message: "Account created successfully",
      token,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};



export const signin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userFound = await User.findOne({ email });

    if (!userFound) {
      return res.status(404).json({
        message: "User not found. Please create an account first.",
        success: false,
      });
    }

    if (userFound.password !== password) {
      return res.status(401).json({
        message: "Invalid password",
        success: false,
      });
    }

    const token = jwt.sign(
      { email: userFound.email, id: userFound._id },
      jwt_secret,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      message: "User signed in successfully",
      success: true,
      token,
    });
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};
