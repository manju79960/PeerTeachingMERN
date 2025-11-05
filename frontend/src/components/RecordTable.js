import React from "react";

export default function RecordTable({ records, editRecord, deleteRecord }) {
  return (
    <table className="records-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Subject</th>
          <th>Teacher</th>
          <th>Learner</th>
          <th>Notes</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {records.map((r) => (
          <tr key={r._id}>
            <td>{r.date}</td>
            <td>{r.subject}</td>
            <td>{r.teacher}</td>
            <td>{r.learner}</td>
            <td>{r.notes}</td>
            <td>
              <button onClick={() => editRecord(r)}>✏️ Edit</button>
              <button onClick={() => deleteRecord(r._id)}>🗑️ Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
