import { useState, useEffect } from "react";
import { Dumbbell, Flame, Hash, Repeat, Scale, Calendar, Plus, Edit2, Trash2, Activity, TrendingUp } from "lucide-react";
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
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadWorkouts = async () => {
    try {
      const res = await listByUid(uid);
      setWorkouts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (uid) loadWorkouts();
  }, [uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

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
      alert("Failed to save workout");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this workout?")) {
      try {
        await deleteWorkout(id);
        loadWorkouts();
      } catch (err) {
        console.log(err);
        alert("Failed to delete workout");
      }
    }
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      exercise: "",
      sets: "",
      reps: "",
      weight: "",
      calories: "",
      date: "",
    });
  };

  // Calculate today's stats
  const today = new Date().toISOString().split('T')[0];
  const todayWorkouts = workouts.filter(w => w.date === today);
  const todayStats = todayWorkouts.reduce((acc, workout) => ({
    totalExercises: acc.totalExercises + 1,
    totalSets: acc.totalSets + (parseInt(workout.sets) || 0),
    totalReps: acc.totalReps + (parseInt(workout.reps) || 0) * (parseInt(workout.sets) || 0),
    totalCalories: acc.totalCalories + (parseInt(workout.calories) || 0),
  }), { totalExercises: 0, totalSets: 0, totalReps: 0, totalCalories: 0 });

  // Sort workouts by date (most recent first)
  const sortedWorkouts = [...workouts].sort((a, b) => b.date.localeCompare(a.date));

  if (loading) {
    return (
      <>
        <NavBar />
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading workouts...</p>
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
              <Dumbbell className="w-8 h-8 text-blue-600" />
              Workout Tracker
            </h1>
            <p className="text-gray-600">Track your exercises and monitor your fitness progress</p>
          </div>

          {/* Today's Stats Banner */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
              <Activity className="w-6 h-6 text-blue-600" />
              Today's Activity
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-center gap-2 mb-1">
                  <Dumbbell className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-gray-700">Exercises</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayStats.totalExercises}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-1">
                  <Hash className="w-4 h-4 text-gray-700" />
                  <p className="text-sm text-gray-700">Total Sets</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayStats.totalSets}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="flex items-center gap-2 mb-1">
                  <Repeat className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-gray-700">Total Reps</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayStats.totalReps}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-1">
                  <Flame className="w-4 h-4 text-gray-700" />
                  <p className="text-sm text-gray-700">Calories</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{todayStats.totalCalories}</p>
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
                      {editingId ? "Edit Workout" : "Log Workout"}
                    </h2>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {/* Exercise Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Exercise Name
                      </label>
                      <div className="relative">
                        <Dumbbell className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="e.g., Bench Press"
                          value={form.exercise}
                          onChange={(e) => setForm({ ...form, exercise: e.target.value })}
                          required
                          className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Sets & Reps Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Sets
                        </label>
                        <div className="relative">
                          <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="number"
                            placeholder="3"
                            value={form.sets}
                            onChange={(e) => setForm({ ...form, sets: e.target.value })}
                            required
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Reps
                        </label>
                        <div className="relative">
                          <Repeat className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="number"
                            placeholder="12"
                            value={form.reps}
                            onChange={(e) => setForm({ ...form, reps: e.target.value })}
                            required
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Weight & Calories Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Weight (kg)
                        </label>
                        <div className="relative">
                          <Scale className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="number"
                            placeholder="50"
                            value={form.weight}
                            onChange={(e) => setForm({ ...form, weight: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Calories
                        </label>
                        <div className="relative">
                          <Flame className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="number"
                            placeholder="200"
                            value={form.calories}
                            onChange={(e) => setForm({ ...form, calories: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Date Input */}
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
                          className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSubmit}
                      disabled={submitting || !form.exercise || !form.sets || !form.reps || !form.date}
                      className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          {editingId ? "Updating..." : "Logging..."}
                        </>
                      ) : (
                        <>
                          {editingId ? <Edit2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          {editingId ? "Update Workout" : "Log Workout"}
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

            {/* Workout History Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                  Workout History
                </h2>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  {workouts.length} workouts
                </span>
              </div>

              {sortedWorkouts.length > 0 ? (
                <div className="space-y-3">
                  {sortedWorkouts.map((w) => (
                    <WorkoutCard
                      key={w._id}
                      workout={w}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      isToday={w.date === today}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-12 text-center border border-gray-100">
                  <Dumbbell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No workouts logged yet</h3>
                  <p className="text-gray-500 mb-6">Start tracking your exercises to monitor your progress</p>
                </div>
              )}
            </div>

          </div>

          {/* Tips Section */}
          <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              💡 Workout Tips
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Track your workouts immediately after completing them for accurate records</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Gradually increase weight and reps to ensure progressive overload</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>Review your history regularly to identify patterns and adjust your training</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Workout Card Component
const WorkoutCard = ({ workout, onEdit, onDelete, isToday }) => {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border p-5 transition-all hover:shadow-md ${isToday ? 'border-blue-200 bg-blue-50/50' : 'border-gray-100'}`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{workout.exercise}</h3>
            {isToday && (
              <span className="px-2 py-0.5 bg-blue-500 text-white text-xs font-medium rounded-full">
                Today
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span>{formatDate(workout.date)}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(workout)}
            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(workout._id)}
            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Workout Stats */}
      <div className="grid grid-cols-4 gap-3">
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <div className="flex items-center gap-1 mb-1">
            <Hash className="w-3 h-3 text-blue-600" />
            <p className="text-xs text-gray-600">Sets</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{workout.sets}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
          <div className="flex items-center gap-1 mb-1">
            <Repeat className="w-3 h-3 text-gray-700" />
            <p className="text-xs text-gray-600">Reps</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{workout.reps}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <div className="flex items-center gap-1 mb-1">
            <Scale className="w-3 h-3 text-blue-600" />
            <p className="text-xs text-gray-600">Weight</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{workout.weight || 0}kg</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
          <div className="flex items-center gap-1 mb-1">
            <Flame className="w-3 h-3 text-gray-700" />
            <p className="text-xs text-gray-600">Calories</p>
          </div>
          <p className="text-lg font-bold text-gray-900">{workout.calories || 0}</p>
        </div>
      </div>
    </div>
  );
};

export default Workouts;
