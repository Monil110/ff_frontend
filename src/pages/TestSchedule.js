import React, { useEffect, useState } from "react";

function TestSchedule() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/schedule/test")
      .then(res => res.text())
      .then(text => setData(text))
      .catch(err => setData("Error: " + err.message));
  }, []);

  return (
    <div style={{ padding: "20px", fontSize: "20px" }}>
      <h2>Schedule Test API Result:</h2>
      <p>{data}</p>
    </div>
  );
}

export default TestSchedule;
