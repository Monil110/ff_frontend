import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import { addSchedule, listByUid, updateSchedule, deleteSchedule } from "../services/scheduleService";
import NavBar from "../components/NavBar";

const Schedule = () => {
  const { uid } = useAuthContext();

  const [schedules, setSchedules] = useState([]);
  const [form, setForm] = useState({
    task: "",
    date: "",
    time: "",
  });

  const [editingId, setEditingId] = useState(null);

  const loadSchedules = async () => {
    try {
      const res = await listByUid(uid);
      setSchedules(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (uid) loadSchedules();
  }, [uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { uid, ...form };

    try {
      if (editingId) {
        await updateSchedule(editingId, payload);
        setEditingId(null);
      } else {
        await addSchedule(payload);
      }

      setForm({
        task: "",
        date: "",
        time: "",
      });

      loadSchedules();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    await deleteSchedule(id);
    loadSchedules();
  };

  const handleEdit = (s) => {
    setEditingId(s._id);
    setForm({
      task: s.task,
      date: s.date,
      time: s.time,
    });
  };

  return (
    <>
      <NavBar />

      <div style={{ padding: "20px" }}>
        <h1>Schedule</h1>

        {/* Schedule Form */}
        <form onSubmit={handleSubmit} style={formStyle}>
          <input 
            placeholder="Task Title" 
            value={form.task} 
            onChange={(e) => setForm({ ...form, task: e.target.value })} 
            required 
          />

          <input 
            type="date" 
            value={form.date} 
            onChange={(e) => setForm({ ...form, date: e.target.value })} 
            required 
          />

          <input 
            type="time" 
            value={form.time} 
            onChange={(e) => setForm({ ...form, time: e.target.value })} 
            required 
          />

          <button type="submit">
            {editingId ? "Update" : "Add"} Schedule
          </button>
        </form>

        {/* Schedule List */}
        <div>
          <h2>Upcoming Tasks</h2>
          {schedules.length === 0 && <p>No schedules added.</p>}

          {schedules.map((s) => (
            <div key={s._id} style={box}>
              <p><b>{s.task}</b></p>
              <p>{s.date} at {s.time}</p>

              <button onClick={() => handleEdit(s)}>Edit</button>
              <button 
                onClick={() => handleDelete(s._id)} 
                style={{ marginLeft: "10px", color: "red" }}
              >
                Delete
              </button>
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

export default Schedule;
