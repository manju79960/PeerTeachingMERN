import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [sessions, setSessions] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    teacher: "",
    learner: "",
    remarks: "",
    notes: "",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [dark, setDark] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const addSession = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...sessions];
      updated[editIndex] = formData;
      setSessions(updated);
      setEditIndex(null);
    } else {
      setSessions([...sessions, formData]);
    }
    setFormData({
      date: "",
      teacher: "",
      learner: "",
      remarks: "",
      notes: "",
    });
  };

  const deleteSession = (index) => {
    const updated = sessions.filter((_, i) => i !== index);
    setSessions(updated);
  };

  const editSession = (index) => {
    setFormData(sessions[index]);
    setEditIndex(index);
    setPage("add");
  };

  return (
    <div className={dark ? "App dark" : "App"}>
      <header>
        <h1>Peer Teaching Portal</h1>
        <div className="nav-buttons">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("add")}>Add Session</button>
          <button className="theme-btn" onClick={() => setDark(!dark)}>
            {dark ? "🌞 Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </header>

      {page === "home" && (
        <section className="home">
          <h2>Saved Peer Teaching Sessions</h2>
          {sessions.length === 0 ? (
            <p>No sessions added yet.</p>
          ) : (
            <div className="session-list">
              {sessions.map((s, i) => (
                <div className="session-card" key={i}>
                  <p><strong>Date:</strong> {s.date}</p>
                  <p><strong>Teacher:</strong> {s.teacher}</p>
                  <p><strong>Learner:</strong> {s.learner}</p>
                  <p><strong>Remarks:</strong> {s.remarks}</p>
                  <p><strong>Notes:</strong> {s.notes}</p>
                  <div className="session-buttons">
                    <button className="edit" onClick={() => editSession(i)}>✏️ Edit</button>
                    <button className="delete" onClick={() => deleteSession(i)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {page === "about" && (
        <section className="about">
          <h2>About</h2>
          <p>
            This portal helps record Peer Teaching Sessions including date, teacher, learner, remarks,
            and notes. You can easily add, edit, and delete your records while switching between light and dark themes.
          </p>
        </section>
      )}

      {page === "add" && (
        <section className="form-section">
          <h2>{editIndex !== null ? "Edit Session" : "Add Peer Teaching Session"}</h2>
          <form onSubmit={addSession}>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="teacher"
              placeholder="Teacher Name"
              value={formData.teacher}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="learner"
              placeholder="Learner Name"
              value={formData.learner}
              onChange={handleChange}
              required
            />
            <textarea
              name="remarks"
              placeholder="Remarks"
              value={formData.remarks}
              onChange={handleChange}
              required
            ></textarea>
            <textarea
              name="notes"
              placeholder="Additional Notes"
              value={formData.notes}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">
              {editIndex !== null ? "Update Session" : "Add Session"}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

export default App;
