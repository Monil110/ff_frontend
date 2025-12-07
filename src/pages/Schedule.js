import { useState, useEffect } from "react";
import { Calendar, Clock, Plus, Edit2, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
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
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadSchedules = async () => {
    try {
      const res = await listByUid(uid);
      setSchedules(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (uid) loadSchedules();
  }, [uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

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
      alert("Failed to save schedule");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteSchedule(id);
        loadSchedules();
      } catch (err) {
        console.log(err);
        alert("Failed to delete schedule");
      }
    }
  };

  const handleEdit = (s) => {
    setEditingId(s._id);
    setForm({
      task: s.task,
      date: s.date,
      time: s.time,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      task: "",
      date: "",
      time: "",
    });
  };

  // Categorize schedules
  const today = new Date().toISOString().split('T')[0];
  const upcomingSchedules = schedules.filter(s => s.date >= today).sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    return dateCompare !== 0 ? dateCompare : a.time.localeCompare(b.time);
  });
  const pastSchedules = schedules.filter(s => s.date < today).sort((a, b) => b.date.localeCompare(a.date));

  if (loading) {
    return (
      <>
        <NavBar />
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gray-300 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading schedules...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <NavBar />

      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Calendar className="w-8 h-8 text-orange-500" />
              My Schedule
            </h1>
            <p className="text-gray-600">Plan your workouts and stay on track with your fitness goals</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Form Section */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-8">
                <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-6 text-white">
                  <div className="flex items-center gap-3">
                    <Plus className="w-6 h-6" />
                    <h2 className="text-xl font-bold">
                      {editingId ? "Edit Task" : "Add New Task"}
                    </h2>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {/* Task Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Task Description
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Morning cardio workout"
                        value={form.task}
                        onChange={(e) => setForm({ ...form, task: e.target.value })}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                      />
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
                          className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Time Input */}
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
                          className="w-full pl-11 pr-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSubmit}
                      disabled={submitting || !form.task || !form.date || !form.time}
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
                          {editingId ? "Update Task" : "Add Task"}
                        </>
                      )}
                    </button>

                    {/* Cancel Button (only show when editing) */}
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

            {/* Schedule List Section */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Upcoming Tasks */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                  <h2 className="text-xl font-bold text-gray-900">Upcoming Tasks</h2>
                  <span className="ml-auto bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {upcomingSchedules.length}
                  </span>
                </div>

                {upcomingSchedules.length > 0 ? (
                  <div className="space-y-3">
                    {upcomingSchedules.map((s) => (
                      <ScheduleCard
                        key={s._id}
                        schedule={s}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        isPast={false}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
                    <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No upcoming tasks scheduled</p>
                    <p className="text-sm text-gray-400 mt-1">Add your first task to get started!</p>
                  </div>
                )}
              </div>

              {/* Past Tasks */}
              {pastSchedules.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle className="w-6 h-6 text-gray-400" />
                    <h2 className="text-xl font-bold text-gray-900">Past Tasks</h2>
                    <span className="ml-auto bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                      {pastSchedules.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {pastSchedules.slice(0, 5).map((s) => (
                      <ScheduleCard
                        key={s._id}
                        schedule={s}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        isPast={true}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Tips Section */}
          <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              💡 Scheduling Tips
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <span>Schedule workouts at consistent times to build a routine</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <span>Set realistic goals and don't over-schedule yourself</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-500">•</span>
                <span>Review and adjust your schedule weekly for best results</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Schedule Card Component
const ScheduleCard = ({ schedule, onEdit, onDelete, isPast }) => {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className={`bg-white rounded-2xl shadow-sm border p-5 transition-all hover:shadow-md ${isPast ? 'opacity-60 border-gray-200' : 'border-gray-100'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{schedule.task}</h3>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-orange-500" />
              <span>{formatDate(schedule.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-500" />
              <span>{formatTime(schedule.time)}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(schedule)}
            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(schedule._id)}
            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Schedule;