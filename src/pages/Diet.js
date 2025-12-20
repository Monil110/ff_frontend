import { useState, useEffect } from "react";
import { Apple, Flame, Beef, Wheat, Droplet, Clock, Calendar, Plus, Edit2, Trash2, Pizza } from "lucide-react";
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
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadDiet = async () => {
    try {
      const res = await listByUid(uid);
      setDietList(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (uid) loadDiet();
  }, [uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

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
      alert("Failed to save diet entry");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      try {
        await deleteDiet(id);
        loadDiet();
      } catch (err) {
        console.log(err);
        alert("Failed to delete entry");
      }
    }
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      food: "",
      calories: "",
      protein: "",
      carbs: "",
      fats: "",
      time: "",
      date: "",
    });
  };

  // Calculate daily totals
  const today = new Date().toISOString().split('T')[0];
  const todayEntries = dietList.filter(d => d.date === today);
  const todayTotals = todayEntries.reduce((acc, entry) => ({
    calories: acc.calories + (parseInt(entry.calories) || 0),
    protein: acc.protein + (parseInt(entry.protein) || 0),
    carbs: acc.carbs + (parseInt(entry.carbs) || 0),
    fats: acc.fats + (parseInt(entry.fats) || 0),
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });

  // Sort entries by date and time (most recent first)
  const sortedDietList = [...dietList].sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) return dateCompare;
    return b.time.localeCompare(a.time);
  });

  if (loading) {
    return (
      <>
        <NavBar />
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading diet entries...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <NavBar />

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Apple className="w-8 h-8 text-blue-600" />
              Diet Tracking
            </h1>
            <p className="text-gray-600">Monitor your nutrition and reach your fitness goals</p>
          </div>

          {/* Today's Summary */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
              <Flame className="w-6 h-6 text-blue-600" />
              Today's Nutrition
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-center gap-2 mb-1">
                  <Flame className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-gray-700">Calories</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayTotals.calories}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-1">
                  <Beef className="w-4 h-4 text-gray-700" />
                  <p className="text-sm text-gray-700">Protein</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayTotals.protein}g</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-center gap-2 mb-1">
                  <Wheat className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-gray-700">Carbs</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayTotals.carbs}g</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-1">
                  <Droplet className="w-4 h-4 text-gray-700" />
                  <p className="text-sm text-gray-700">Fats</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayTotals.fats}g</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Form Section */}
            <div className="lg:col-span-1">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-8">
                <div className="bg-gray-900 p-6 text-white">
                  <div className="flex items-center gap-3">
                    <Plus className="w-6 h-6" />
                    <h2 className="text-xl font-bold">
                      {editingId ? "Edit Entry" : "Add New Entry"}
                    </h2>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {/* Food Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Food Name
                      </label>
                      <div className="relative">
                        <Pizza className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="e.g., Grilled Chicken Salad"
                          value={form.food}
                          onChange={(e) => setForm({ ...form, food: e.target.value })}
                          required
                          className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Calories Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Calories
                      </label>
                      <div className="relative">
                        <Flame className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="number"
                          placeholder="e.g., 350"
                          value={form.calories}
                          onChange={(e) => setForm({ ...form, calories: e.target.value })}
                          required
                          className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Macros Grid */}
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          Protein (g)
                        </label>
                        <input
                          type="number"
                          placeholder="30"
                          value={form.protein}
                          onChange={(e) => setForm({ ...form, protein: e.target.value })}
                          className="w-full px-3 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          Carbs (g)
                        </label>
                        <input
                          type="number"
                          placeholder="45"
                          value={form.carbs}
                          onChange={(e) => setForm({ ...form, carbs: e.target.value })}
                          className="w-full px-3 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          Fats (g)
                        </label>
                        <input
                          type="number"
                          placeholder="15"
                          value={form.fats}
                          onChange={(e) => setForm({ ...form, fats: e.target.value })}
                          className="w-full px-3 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="date"
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                            required
                            className="w-full pl-11 pr-3 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Time
                        </label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="time"
                            value={form.time}
                            onChange={(e) => setForm({ ...form, time: e.target.value })}
                            required
                            className="w-full pl-11 pr-3 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSubmit}
                      disabled={submitting || !form.food || !form.calories || !form.date || !form.time}
                      className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          {editingId ? "Updating..." : "Adding..."}
                        </>
                      ) : (
                        <>
                          {editingId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          {editingId ? "Update Entry" : "Add Entry"}
                        </>
                      )}
                    </button>

                    {/* Cancel Button */}
                    {editingId && (
                      <button
                        onClick={handleCancelEdit}
                        className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Diet List Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Apple className="w-6 h-6 text-blue-600" />
                  Diet Entries
                </h2>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  {dietList.length} entries
                </span>
              </div>

              {sortedDietList.length > 0 ? (
                <div className="space-y-3">
                  {sortedDietList.map((d) => (
                    <DietCard
                      key={d._id}
                      diet={d}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      isToday={d.date === today}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-12 text-center border border-gray-100">
                  <Apple className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No diet entries yet</h3>
                  <p className="text-gray-500 mb-6">Start tracking your meals to monitor your nutrition</p>
                </div>
              )}
            </div>

          </div>

          {/* Tips Section */}
          <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              💡 Nutrition Tips
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Log your meals immediately after eating for accurate tracking</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Balance your macros: aim for adequate protein, moderate carbs, and healthy fats</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Stay consistent with your calorie goals for best results</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Diet Card Component
const DietCard = ({ diet, onEdit, onDelete, isToday }) => {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border p-5 transition-all hover:shadow-md ${isToday ? 'border-blue-200 bg-blue-50/50' : 'border-gray-100'}`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{diet.food}</h3>
            {isToday && (
              <span className="px-2 py-0.5 bg-blue-500 text-white text-xs font-medium rounded-full">
                Today
              </span>
            )}
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>{formatDate(diet.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>{formatTime(diet.time)}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(diet)}
            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(diet._id)}
            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Nutrition Info */}
      <div className="grid grid-cols-4 gap-3">
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <div className="flex items-center gap-1 mb-1">
            <Flame className="w-3 h-3 text-blue-600" />
            <p className="text-xs text-gray-600">Calories</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{diet.calories}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
          <div className="flex items-center gap-1 mb-1">
            <Beef className="w-3 h-3 text-gray-700" />
            <p className="text-xs text-gray-600">Protein</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{diet.protein}g</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <div className="flex items-center gap-1 mb-1">
            <Wheat className="w-3 h-3 text-blue-600" />
            <p className="text-xs text-gray-600">Carbs</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{diet.carbs}g</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
          <div className="flex items-center gap-1 mb-1">
            <Droplet className="w-3 h-3 text-gray-700" />
            <p className="text-xs text-gray-600">Fats</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{diet.fats}g</p>
        </div>
      </div>
    </div>
  );
};

export default Diet;
