import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { getByUid, update } from "../services/userService";
import NavBar from "../components/NavBar";

const Profile = () => {
  const { uid } = useAuthContext();
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    age: "",
    height: "",
    weight: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await getByUid(uid);
        const user = res.data;

        setForm({
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          phone: user.phone || "",
          age: user.age || "",
          height: user.height || "",
          weight: user.weight || "",
        });
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    if (uid) loadProfile();
  }, [uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await update(uid, form);
      alert("Profile updated!");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <>
      <NavBar />

      <div style={{ padding: "20px" }}>
        <h1>Profile</h1>

        <form onSubmit={handleSubmit} style={formStyle}>

          <input
            placeholder="First Name"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            required
          />

          <input
            placeholder="Last Name"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            required
          />

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            type="number"
          />

          <input
            placeholder="Height (cm)"
            value={form.height}
            onChange={(e) => setForm({ ...form, height: e.target.value })}
            type="number"
          />

          <input
            placeholder="Weight (kg)"
            value={form.weight}
            onChange={(e) => setForm({ ...form, weight: e.target.value })}
            type="number"
          />

          <button type="submit">Update Profile</button>
        </form>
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

export default Profile;
