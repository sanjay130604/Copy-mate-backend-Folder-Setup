// backend/controllers/authController.js
const User = require("../models/user.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");
/**
 * Create a JWT token
 * @param {string} userId - MongoDB User ID
 * @returns {string} JWT token
 */
const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d", // tokens last 7 days
  });
};

// ====================== REGISTER USER ======================
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1️⃣ Check if user already exists
    let user = await User.findOne({ email });
    if (user)
      return res.status(400).json({ message: "User already exists" });

    // 2️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3️⃣ Create new user
    user = new User({ name, email, password: hashedPassword });
    await user.save();

    // 4️⃣ Generate JWT token
    const token = createToken(user._id);

    // 5️⃣ Respond with user + token
    res.status(201).json({
      message: "User registered successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Register error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ====================== LOGIN USER ======================
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("👉 Login request:", req.body);

    // 1️⃣ Find user by email
    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({ message: "Invalid credentials" });

    console.log(
      "👉 Found user:",
      user.email,
      "Hashed password:",
      user.password
    );

    // 2️⃣ Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    // 3️⃣ Generate JWT token
    const token = createToken(user._id);

    // 4️⃣ Respond with token + user info
    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};


// ----------------- FORGOT PASSWORD (send OTP) -----------------
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const user = await User.findOne({ email });
    if (!user) {
      // For security, respond with success message anyway (don't reveal user existence)
      return res.json({ message: "If that email exists, an OTP was sent." });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash OTP before saving
    const hashedOTP = crypto.createHash("sha256").update(otp).digest("hex");
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

    user.resetOTP = hashedOTP;
    user.resetOTPExpires = new Date(expires);
    await user.save();

    // Send OTP via email
    const subject = "Your CopyMate password reset OTP";
    const html = `
      <p>Use the following 6-digit OTP to reset your CopyMate password. It expires in 10 minutes.</p>
      <h2>${otp}</h2>
      <p>If you didn't request this, you can ignore this email.</p>
    `;

    await sendEmail({ to: user.email, subject, html });

    return res.json({ message: "If that email exists, an OTP was sent." });
  } catch (error) {
    console.error("forgotPassword error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ----------------- VERIFY OTP -----------------
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ message: "Email and OTP required" });

    const user = await User.findOne({ email });
    if (!user || !user.resetOTP)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    if (user.resetOTPExpires < Date.now())
      return res.status(400).json({ message: "OTP expired" });

    const hashedOTP = crypto.createHash("sha256").update(otp).digest("hex");
    if (hashedOTP !== user.resetOTP)
      return res.status(400).json({ message: "Invalid OTP" });

    // Optionally, you can create a short-lived token to allow password reset
    // For simplicity: return success so frontend can show reset form
    return res.json({ message: "OTP verified" });
  } catch (error) {
    console.error("verifyOTP error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ----------------- RESET PASSWORD (with email + otp) -----------------
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword)
      return res.status(400).json({ message: "Email, OTP and new password required" });

    const user = await User.findOne({ email });
    if (!user || !user.resetOTP)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    if (user.resetOTPExpires < Date.now())
      return res.status(400).json({ message: "OTP expired" });

    const hashedOTP = crypto.createHash("sha256").update(otp).digest("hex");
    if (hashedOTP !== user.resetOTP)
      return res.status(400).json({ message: "Invalid OTP" });

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    user.password = hashedPassword;

    // Clear reset fields
    user.resetOTP = undefined;
    user.resetOTPExpires = undefined;
    await user.save();

    // Optionally sign them in immediately
    const token = createToken(user._id);

    return res.json({
      message: "Password reset successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("resetPassword error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};