import React, { useEffect, useState } from "react";
import axios from "axios";
import { CSVLink } from "react-csv";
import "./Home.css"; // optional – we’ll style it next

const Home = () => {
  const [sessions, setSessions] = useState([]);
  const [sortBy, setSortBy] = useState("date");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/sessions");
        setSessions(res.data);
      } catch (error) {
        console.error("Error fetching sessions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, []);

  // ✅ Safe sorting to prevent undefined errors
  const sortedSessions = [...sessions].sort((a, b) => {
    if (sortBy === "teacherName") {
      const teacherA = a.teacherName?.toLowerCase() || "";
      const teacherB = b.teacherName?.toLowerCase() || "";
      return teacherA.localeCompare(teacherB);
    }
    return new Date(b.date) - new Date(a.date);
  });

  if (loading) return <p className="loading-text">⏳ Loading sessions...</p>;

  return (
    <div className="home-container">
      <h2 className="page-title">📘 Peer Teaching Records</h2>

      <div className="controls">
        <select className="sort-dropdown" onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="teacherName">Sort by Teacher</option>
        </select>

        <CSVLink
          data={sessions}
          filename="peer_teaching_records.csv"
          className="export-btn"
        >
          ⬇️ Export to CSV
        </CSVLink>
      </div>

      {sessions.length === 0 ? (
        <p className="no-data">No peer teaching sessions found. Try adding some!</p>
      ) : (
        <div className="table-wrapper">
          <table className="session-table">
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
              {sortedSessions.map((s, i) => (
                <tr key={i}>
                  <td>{s.teacherName || "—"}</td>
                  <td>{s.subject || "—"}</td>
                  <td>{new Date(s.date).toLocaleDateString()}</td>
                  <td>{s.duration}</td>
                  <td>{s.remarks || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Home;
