import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import { addWorkout, listByUid, updateWorkout, deleteWorkout } from "../services/workoutService";
import NavBar from "../components/NavBar";

const Workouts = () => {
  const { uid } = useAuthContext();

  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState({
    exercise: "",
    sets: "",
    reps: "",
    weight: "",
    calories: "",
    date: "",
  });

  const [editingId, setEditingId] = useState(null);

  // Load workouts on page load
  const loadWorkouts = async () => {
    try {
      const res = await listByUid(uid);
      setWorkouts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (uid) loadWorkouts();
  }, [uid]);

  // Handle add or update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { uid, ...form };

    try {
      if (editingId) {
        await updateWorkout(editingId, payload);
        setEditingId(null);
      } else {
        await addWorkout(payload);
      }

      setForm({
        exercise: "",
        sets: "",
        reps: "",
        weight: "",
        calories: "",
        date: "",
      });

      loadWorkouts();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    await deleteWorkout(id);
    loadWorkouts();
  };

  const handleEdit = (w) => {
    setEditingId(w._id);
    setForm({
      exercise: w.exercise,
      sets: w.sets,
      reps: w.reps,
      weight: w.weight,
      calories: w.calories,
      date: w.date,
    });
  };

  return (
    <>
      <NavBar />

      <div style={{ padding: "20px" }}>
        <h1>Workouts</h1>

        {/* Workout Form */}
        <form onSubmit={handleSubmit} style={formStyle}>
          <input placeholder="Exercise" value={form.exercise} onChange={(e) => setForm({ ...form, exercise: e.target.value })} required />

          <input placeholder="Sets" value={form.sets} onChange={(e) => setForm({ ...form, sets: e.target.value })} required />

          <input placeholder="Reps" value={form.reps} onChange={(e) => setForm({ ...form, reps: e.target.value })} required />

          <input placeholder="Weight" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />

          <input placeholder="Calories" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} />

          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />

          <button type="submit">{editingId ? "Update" : "Add"} Workout</button>
        </form>

        {/* Workout List */}
        <div>
          <h2>My Workouts</h2>
          {workouts.map((w) => (
            <div key={w._id} style={box}>
              <p><b>{w.exercise}</b> — {w.calories} cal</p>
              <p>{w.sets} sets × {w.reps} reps</p>
              <p>Date: {w.date}</p>

              <button onClick={() => handleEdit(w)}>Edit</button>
              <button onClick={() => handleDelete(w._id)} style={{ marginLeft: "10px", color: "red" }}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  width: "250px",
  gap: "10px",
  marginBottom: "20px",
};

const box = {
  background: "#eee",
  padding: "10px",
  borderRadius: "8px",
  marginBottom: "10px",
};

export default Workouts;
