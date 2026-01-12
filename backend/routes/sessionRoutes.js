import express from "express";
import Session from "../models/Session.js";
import optionalAuth from "../middleware/optionalAuth.js";

const router = express.Router();

// POST - Add session (auth optional to preserve legacy flow)
router.post("/", optionalAuth, async (req, res) => {
  try {
    const payload = {
      ...req.body,
      createdBy: req.user
        ? { name: req.user.name, email: req.user.email }
        : undefined,
    };
    const newSession = new Session(payload);
    const savedSession = await newSession.save();
    res.status(201).json(savedSession);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET - Fetch all sessions
router.get("/", async (req, res) => {
  try {
    const sessions = await Session.find();
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE - Delete session
router.delete("/:id", optionalAuth, async (req, res) => {
  try {
    await Session.findByIdAndDelete(req.params.id);
    res.json({ message: "Session deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT - Edit session
router.put("/:id", optionalAuth, async (req, res) => {
  try {
    const updated = await Session.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
