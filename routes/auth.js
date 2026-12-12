const bcrypt = require("bcrypt");
const express = require("express");
const user = require("../models/user");
const jwt = require("jsonwebtoken");
const { model } = require("mongoose");
const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;

    const existingUser = await user.findOne({ $or: [{ email }, { name }] });

    if (existingUser) {
      res.status(400).json({
        message: "user already exists",
      });
      return;
    }
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await user.create({
      name,
      email,
      password: hashedPassword,
    });
    res.status(201).json({
      message: " new user created",
    });
  } catch (e) {
    res.status(400).json({
      message: "some error occured",
      error: console.log(e),
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await user.findOne({ email });

    if (!existingUser) {
      res.status(400).json({
        message: "invalid email or password",
      });
      return;
    }

    const pass = await bcrypt.compare(password, existingUser.password);

    if (pass) {
      const token = jwt.sign({ id: existingUser._id }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });

      res.status(200).json({
        data: token,
        message: "login successful",
      });
    } else {
      res.status(400).json({
        message: "invalid email or password",
      });
    }
  } catch (e) {
    res.status(500).json({
      message: "some error occured",
      e,
    });
  }
});

module.exports = router;
