import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { getDashboard } from "../services/dashboardService";
import NavBar from "../components/NavBar";

const Dashboard = () => {
  const { uid } = useAuthContext();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;

    const fetchDashboard = async () => {
      try {
        const res = await getDashboard(uid);
        setData(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [uid]);

  if (loading) return <h2>Loading...</h2>;
  if (!data) return <h3>No dashboard data available</h3>;

  return (
    <>
      <NavBar />

      <div style={{ padding: "20px" }}>
        <h1>Dashboard</h1>

        {/* Today Summary */}
        <div style={box}>
          <h2>Today's Summary</h2>
          <p>Calories Eaten: {data?.todayCalories?.eaten}</p>
          <p>Calories Burned: {data?.todayCalories?.burned}</p>
          <p>Protein: {data?.macros?.protein}g</p>
          <p>Carbs:   {data?.macros?.carbs}g</p>
          <p>Fats:    {data?.macros?.fats}g</p>
        </div>

        {/* Recent Workouts */}
        <div style={box}>
          <h2>Recent Workouts</h2>
          {data.recentWorkouts?.length === 0 ? (
            <p>No workouts</p>
          ) : (
            data.recentWorkouts.map((w) => (
              <p key={w._id}>
                {w.exercise} — {w.calories} cal
              </p>
            ))
          )}
        </div>

        {/* Recent Diet */}
        <div style={box}>
          <h2>Recent Diet Entries</h2>
          {data.recentDiet?.length === 0 ? (
            <p>No diet entries</p>
          ) : (
            data.recentDiet.map((d) => (
              <p key={d._id}>
                {d.food} — {d.calories} cal
              </p>
            ))
          )}
        </div>

        {/* Upcoming Schedule */}
        <div style={box}>
          <h2>Upcoming Schedule</h2>
          {data.upcomingSchedule?.length === 0 ? (
            <p>No upcoming tasks</p>
          ) : (
            data.upcomingSchedule.map((s) => (
              <p key={s._id}>
                {s.date} - {s.task} at {s.time}
              </p>
            ))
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

export default Dashboard;
