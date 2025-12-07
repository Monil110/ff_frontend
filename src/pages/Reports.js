import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { getDailySummary } from "../services/summaryService";
import { filterByDay, filterByWeek, filterByMonth } from "../services/filterService";
import NavBar from "../components/NavBar";

const Reports = () => {
  const { uid } = useAuthContext();

  // Inputs
  const [date, setDate] = useState("");
  const [weekStart, setWeekStart] = useState("");
  const [month, setMonth] = useState("");

  // Results
  const [daily, setDaily] = useState(null);
  const [weekly, setWeekly] = useState(null);
  const [monthly, setMonthly] = useState(null);

  // DAILY
  const handleDaily = async () => {
    try {
      const res = await getDailySummary(uid, date);
      setDaily(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // WEEKLY
  const handleWeek = async () => {
    try {
      const res = await filterByWeek(uid, weekStart);
      setWeekly(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // MONTHLY
  const handleMonth = async () => {
    try {
      const res = await filterByMonth(uid, month);
      setMonthly(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <NavBar />
      <div style={{ padding: "20px" }}>
        
        <h1>Reports</h1>

        {/* DAILY REPORT */}
        <div style={box}>
          <h2>Daily Report</h2>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <button onClick={handleDaily}>Fetch</button>

          {daily && (
            <div style={{ marginTop: "10px" }}>
              <p>Calories Eaten: {daily?.calories?.eaten}</p>
              <p>Calories Burned: {daily?.calories?.burned}</p>
              <p>Protein: {daily?.macros?.protein}</p>
              <p>Carbs: {daily?.macros?.carbs}</p>
              <p>Fats: {daily?.macros?.fats}</p>
            </div>
          )}
        </div>

        {/* WEEKLY REPORT */}
        <div style={box}>
          <h2>Weekly Report</h2>
          <input type="date" value={weekStart} onChange={(e) => setWeekStart(e.target.value)} />
          <button onClick={handleWeek}>Fetch</button>

          {weekly && (
            <div style={{ marginTop: "10px" }}>
              <p>Total Calories Eaten: {weekly?.totals?.eaten}</p>
              <p>Total Calories Burned: {weekly?.totals?.burned}</p>
              <p>Total Protein: {weekly?.totals?.protein}</p>
              <p>Total Carbs: {weekly?.totals?.carbs}</p>
              <p>Total Fats: {weekly?.totals?.fats}</p>
            </div>
          )}
        </div>

        {/* MONTHLY REPORT */}
        <div style={box}>
          <h2>Monthly Report</h2>
          <input 
            type="month" 
            value={month} 
            onChange={(e) => setMonth(e.target.value)} 
          />
          <button onClick={handleMonth}>Fetch</button>

          {monthly && (
            <div style={{ marginTop: "10px" }}>
              <p>Total Calories Eaten: {monthly?.totals?.eaten}</p>
              <p>Total Calories Burned: {monthly?.totals?.burned}</p>
              <p>Total Protein: {monthly?.totals?.protein}</p>
              <p>Total Carbs: {monthly?.totals?.carbs}</p>
              <p>Total Fats: {monthly?.totals?.fats}</p>
            </div>
          )}
        </div>

      </div>
    </>
  );
};

const box = {
  padding: "15px",
  background: "#f0f0f0",
  borderRadius: "8px",
  marginBottom: "20px",
};

export default Reports;
