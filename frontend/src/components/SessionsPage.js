import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SessionsPage.css";

const SessionsPage = () => {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    const res = await axios.get("http://localhost:5000/api/sessions");
    setSessions(res.data);
  };

  const sortByTeacher = () => {
    const sorted = [...sessions].sort((a, b) => a.teacherName.localeCompare(b.teacherName));
    setSessions(sorted);
  };

  const sortByDate = () => {
    const sorted = [...sessions].sort((a, b) => new Date(a.date) - new Date(b.date));
    setSessions(sorted);
  };

  const exportToCSV = () => {
    const headers = ["Teacher Name", "Subject", "Date", "Duration", "Remarks"];
    const rows = sessions.map(s => [s.teacherName, s.subject, s.date, s.duration, s.remarks]);
    let csv = headers.join(",") + "\n" + rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "peer_sessions.csv";
    a.click();
  };

  const filtered = sessions.filter(
    s =>
      s.teacherName.toLowerCase().includes(search.toLowerCase()) ||
      s.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`sessions-page ${darkMode ? "dark" : ""}`}>
      <h2>📚 Peer Teaching Records</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by teacher or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={sortByTeacher}>Sort by Teacher</button>
        <button onClick={sortByDate}>Sort by Date</button>
        <button onClick={exportToCSV}>Export CSV</button>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Teacher</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Duration (hrs)</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((s, i) => (
              <tr key={i}>
                <td>{s.teacherName}</td>
                <td>{s.subject}</td>
                <td>{s.date}</td>
                <td>{s.duration}</td>
                <td>{s.remarks}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="5">No sessions found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SessionsPage;
