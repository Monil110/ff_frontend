import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import { addDiet, listByUid, updateDiet, deleteDiet } from "../services/dietService";
import NavBar from "../components/NavBar";

const Diet = () => {
  const { uid } = useAuthContext();

  const [dietList, setDietList] = useState([]);
  const [form, setForm] = useState({
    food: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
    time: "",
    date: "",
  });

  const [editingId, setEditingId] = useState(null);

  // Load diet entries
  const loadDiet = async () => {
    try {
      const res = await listByUid(uid);
      setDietList(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (uid) loadDiet();
  }, [uid]);

  // Add or update entry
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { uid, ...form };

    try {
      if (editingId) {
        await updateDiet(editingId, payload);
        setEditingId(null);
      } else {
        await addDiet(payload);
      }

      setForm({
        food: "",
        calories: "",
        protein: "",
        carbs: "",
        fats: "",
        time: "",
        date: "",
      });

      loadDiet();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    await deleteDiet(id);
    loadDiet();
  };

  const handleEdit = (d) => {
    setEditingId(d._id);
    setForm({
      food: d.food,
      calories: d.calories,
      protein: d.protein,
      carbs: d.carbs,
      fats: d.fats,
      time: d.time,
      date: d.date,
    });
  };

  return (
    <>
      <NavBar />

      <div style={{ padding: "20px" }}>
        <h1>Diet</h1>

        {/* Diet Form */}
        <form onSubmit={handleSubmit} style={formStyle}>
          <input placeholder="Food" value={form.food} onChange={(e) => setForm({ ...form, food: e.target.value })} required />
          <input placeholder="Calories" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} required />
          <input placeholder="Protein" value={form.protein} onChange={(e) => setForm({ ...form, protein: e.target.value })} />
          <input placeholder="Carbs" value={form.carbs} onChange={(e) => setForm({ ...form, carbs: e.target.value })} />
          <input placeholder="Fats" value={form.fats} onChange={(e) => setForm({ ...form, fats: e.target.value })} />
          <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required />
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />

          <button type="submit">{editingId ? "Update" : "Add"} Diet Entry</button>
        </form>

        {/* Diet List */}
        <div>
          <h2>My Diet Entries</h2>
          {dietList.map((d) => (
            <div key={d._id} style={box}>
              <p><b>{d.food}</b> — {d.calories} cal</p>
              <p>P: {d.protein}g / C: {d.carbs}g / F: {d.fats}g</p>
              <p>{d.date}, {d.time}</p>

              <button onClick={() => handleEdit(d)}>Edit</button>
              <button onClick={() => handleDelete(d._id)} style={{ marginLeft: "10px", color: "red" }}>Delete</button>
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

export default Diet;
