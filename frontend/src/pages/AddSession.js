import React, { useState } from "react";
import axios from "axios";
import "./AddSession.css";

const AddSession = () => {
  const [formData, setFormData] = useState({
    teacherName: "",
    subject: "",
    date: "",
    duration: "",
    remarks: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/sessions", formData);
      setMessage("✅ Session added successfully!");
      setFormData({ teacherName: "", subject: "", date: "", duration: "", remarks: "" });
    } catch {
      setMessage("❌ Error adding session.");
    }
  };

  return (
    <div className="form-wrapper">
      <h2>Add Peer Teaching Session</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <label>Teacher Name</label>
        <input name="teacherName" value={formData.teacherName} onChange={handleChange} required />

        <label>Subject</label>
        <input name="subject" value={formData.subject} onChange={handleChange} required />

        <label>Date</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />

        <label>Duration (hours)</label>
        <input type="number" name="duration" value={formData.duration} onChange={handleChange} required />

        <label>Remarks</label>
        <textarea name="remarks" value={formData.remarks} onChange={handleChange}></textarea>

        <button type="submit">💾 Save Session</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default AddSession;
