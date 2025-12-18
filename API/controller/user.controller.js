import "../models/connection.js";
import url from 'url';
import jwt from "jsonwebtoken";
import rs from "randomstring";


import passwordGenerate from 'generate-password';

import UserSchemaModel from "../models/user.model.js";

export const save = async (req, res) => {
  try {
    const users = await UserSchemaModel.find({ "role": "user" });
    const newId = users.length === 0 ? 1 : users[users.length - 1]._id + 1;

    const password = passwordGenerate.generate({
      length: 8,
      numbers: true,
      symbols: true,
      strict: true,
      lowercase: true
    });

    const userDetails = {
      ...req.body,
      _id: newId,
      password: password,
      status: 1,
      role: 'user',
      info: new Date()  // better than Date()
    };

    console.log("Registering:", userDetails);

    const savedUser = await UserSchemaModel.create(userDetails);

    // send email


    // send success response
    return res.status(201).json({
      status: true,
      message: "User registered successfully",
      user: savedUser
    });

  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error"
    });
  }
};






export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Required fields check
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required." });
    }

    // Find active user by email
    const user = await UserSchemaModel.findOne({ email, status: 1 });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or verify your account." });
    }

    // Check password (plain text check if you are not hashing)
    if (user.password !== password) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }

    // Generate JWT
    const secretKey = process.env.JWT_SECRET || "your-secret-key";
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      secretKey,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      success: true,
      token,
      userDetails: user
    });

  } catch (err) {
    console.error("Login Error:", err, err.stack);
    return res.status(500).json({ success: false, message: err.message });
  }
};


