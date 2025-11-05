import React, { useState, useEffect } from "react";
import axios from "axios";

export default function RecordForm({ fetchRecords, currentRecord, setCurrentRecord }) {
  const [form, setForm] = useState({ date: "", subject: "", teacher: "", learner: "", notes: "" });

  useEffect(() => {
    if (currentRecord) setForm(currentRecord);
  }, [currentRecord]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currentRecord?._id) {
      await axios.put(`http://localhost:5000/api/records/${currentRecord._id}`, form);
    } else {
      await axios.post("http://localhost:5000/api/records", form);
    }
    setForm({ date: "", subject: "", teacher: "", learner: "", notes: "" });
    setCurrentRecord(null);
    fetchRecords();
  };

  return (
    <form className="record-form" onSubmit={handleSubmit}>
      <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
      <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
      <input type="text" placeholder="Teacher" value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} required />
      <input type="text" placeholder="Learner" value={form.learner} onChange={(e) => setForm({ ...form, learner: e.target.value })} required />
      <textarea placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}></textarea>
      <button type="submit">{currentRecord ? "Update" : "Add"} Record</button>
    </form>
  );
}
