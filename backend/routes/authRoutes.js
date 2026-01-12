import express from "express";
import jwt from "jsonwebtoken";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const buildUserProfile = () => ({
  name: process.env.ADMIN_NAME || "Portal Admin",
  email: process.env.ADMIN_EMAIL || "admin@peerportal.com",
  role: process.env.ADMIN_ROLE || "coordinator",
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const adminEmail = process.env.ADMIN_EMAIL || "admin@peerportal.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "LearnTogether!23";
  const secret = process.env.JWT_SECRET || "peer-teaching-secret";

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const user = buildUserProfile();
  const token = jwt.sign(user, secret, { expiresIn: "8h" });

  res.json({ token, user });
});

router.get("/me", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

export default router;

