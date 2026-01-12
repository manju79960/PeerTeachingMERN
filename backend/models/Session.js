import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    teacher: { type: String, required: true },
    subject: { type: String, required: true },
    learner: { type: String, required: true },
    date: { type: String, required: true },
    notes: { type: String },
    remarks: { type: String },
    createdBy: {
      name: { type: String },
      email: { type: String },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Session", sessionSchema);
