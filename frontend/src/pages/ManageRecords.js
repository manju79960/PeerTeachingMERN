import React, { useState, useEffect } from "react";
import axios from "axios";
import RecordForm from "../components/RecordForm";
import RecordTable from "../components/RecordTable";

export default function ManageRecords() {
  const [records, setRecords] = useState([]);
  const [currentRecord, setCurrentRecord] = useState(null);

  const fetchRecords = async () => {
    const res = await axios.get("http://localhost:5000/api/records");
    setRecords(res.data);
  };

  useEffect(() => { fetchRecords(); }, []);

  const deleteRecord = async (id) => {
    await axios.delete(`http://localhost:5000/api/records/${id}`);
    fetchRecords();
  };

  return (
    <div className="manage-container">
      <RecordForm fetchRecords={fetchRecords} currentRecord={currentRecord} setCurrentRecord={setCurrentRecord} />
      <RecordTable records={records} editRecord={setCurrentRecord} deleteRecord={deleteRecord} />
    </div>
  );
}
