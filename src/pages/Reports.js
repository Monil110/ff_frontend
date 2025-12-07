import { useState } from "react";
import { Calendar, TrendingUp, Flame, Activity, Apple, Beef, Droplet } from "lucide-react";
import { useAuthContext } from "../context/AuthContext";
import { getDailySummary } from "../services/summaryService";
import { filterByDay, filterByWeek, filterByMonth } from "../services/filterService";
import NavBar from "../components/NavBar";

const Reports = () => {
  const { uid } = useAuthContext();

  const [date, setDate] = useState("");
  const [weekStart, setWeekStart] = useState("");
  const [month, setMonth] = useState("");

  const [daily, setDaily] = useState(null);
  const [weekly, setWeekly] = useState(null);
  const [monthly, setMonthly] = useState(null);

  const [loadingDaily, setLoadingDaily] = useState(false);
  const [loadingWeekly, setLoadingWeekly] = useState(false);
  const [loadingMonthly, setLoadingMonthly] = useState(false);

  const fetchDaily = async () => {
    setLoadingDaily(true);
    try {
      const res = await getDailySummary(uid, date);
      setDaily(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch daily report");
    } finally {
      setLoadingDaily(false);
    }
  };

  const fetchWeekly = async () => {
    setLoadingWeekly(true);
    try {
      const res = await filterByWeek(uid, weekStart);
      setWeekly(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch weekly report");
    } finally {
      setLoadingWeekly(false);
    }
  };

  const fetchMonthly = async () => {
    setLoadingMonthly(true);
    try {
      const res = await filterByMonth(uid, month);
      setMonthly(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch monthly report");
    } finally {
      setLoadingMonthly(false);
    }
  };

  return (
    <>
      <NavBar />

      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-orange-500" />
              Fitness Reports
            </h1>
            <p className="text-gray-600">Track your progress with detailed daily, weekly, and monthly insights</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Daily Report */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-6 h-6" />
                  <h2 className="text-xl font-bold">Daily Report</h2>
                </div>
                <p className="text-blue-100 text-sm">View your daily nutrition and activity</p>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  />
                </div>

                <button
                  onClick={fetchDaily}
                  disabled={!date || loadingDaily}
                  className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loadingDaily ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Loading...
                    </>
                  ) : (
                    <>
                      <Activity className="w-4 h-4" />
                      Get Daily Report
                    </>
                  )}
                </button>

                {daily && (
                  <div className="mt-6 space-y-4">
                    {/* Calories Section */}
                    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Flame className="w-5 h-5 text-orange-500" />
                        <h3 className="font-semibold text-gray-900">Calories</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Eaten</p>
                          <p className="text-xl font-bold text-gray-900">{daily?.calories?.eaten || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Burned</p>
                          <p className="text-xl font-bold text-gray-900">{daily?.calories?.burned || 0}</p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-orange-200">
                        <p className="text-xs text-gray-600 mb-1">Net Calories</p>
                        <p className="text-2xl font-bold text-orange-600">
                          {(daily?.calories?.eaten || 0) - (daily?.calories?.burned || 0)}
                        </p>
                      </div>
                    </div>

                    {/* Macros Section */}
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Apple className="w-5 h-5 text-blue-500" />
                        <h3 className="font-semibold text-gray-900">Macronutrients</h3>
                      </div>
                      <div className="space-y-2">
                        <MacroBar label="Protein" value={daily?.macros?.protein || 0} color="bg-red-500" icon={<Beef className="w-4 h-4" />} />
                        <MacroBar label="Carbs" value={daily?.macros?.carbs || 0} color="bg-blue-500" icon={<Apple className="w-4 h-4" />} />
                        <MacroBar label="Fats" value={daily?.macros?.fats || 0} color="bg-yellow-500" icon={<Droplet className="w-4 h-4" />} />
                      </div>
                    </div>
                  </div>
                )}

                {!daily && !loadingDaily && (
                  <div className="mt-6 text-center py-8 text-gray-400">
                    <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Select a date to view report</p>
                  </div>
                )}
              </div>
            </div>

            {/* Weekly Report */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-6 h-6" />
                  <h2 className="text-xl font-bold">Weekly Report</h2>
                </div>
                <p className="text-purple-100 text-sm">Track your weekly progress</p>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Week Start Date
                  </label>
                  <input
                    type="date"
                    value={weekStart}
                    onChange={(e) => setWeekStart(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                  />
                </div>

                <button
                  onClick={fetchWeekly}
                  disabled={!weekStart || loadingWeekly}
                  className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loadingWeekly ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Loading...
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4" />
                      Get Weekly Report
                    </>
                  )}
                </button>

                {weekly && (
                  <div className="mt-6 space-y-3">
                    <StatCard label="Calories Eaten" value={weekly?.totals?.eaten || 0} unit="kcal" color="text-orange-600" />
                    <StatCard label="Calories Burned" value={weekly?.totals?.burned || 0} unit="kcal" color="text-red-600" />
                    <StatCard label="Protein" value={weekly?.totals?.protein || 0} unit="g" color="text-red-500" />
                    <StatCard label="Carbs" value={weekly?.totals?.carbs || 0} unit="g" color="text-blue-500" />
                    <StatCard label="Fats" value={weekly?.totals?.fats || 0} unit="g" color="text-yellow-500" />
                  </div>
                )}

                {!weekly && !loadingWeekly && (
                  <div className="mt-6 text-center py-8 text-gray-400">
                    <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Select week start to view report</p>
                  </div>
                )}
              </div>
            </div>

            {/* Monthly Report */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-6 h-6" />
                  <h2 className="text-xl font-bold">Monthly Report</h2>
                </div>
                <p className="text-green-100 text-sm">Review your monthly achievements</p>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Month
                  </label>
                  <input
                    type="month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-green-200 outline-none transition-all"
                  />
                </div>

                <button
                  onClick={fetchMonthly}
                  disabled={!month || loadingMonthly}
                  className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loadingMonthly ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Loading...
                    </>
                  ) : (
                    <>
                      <Activity className="w-4 h-4" />
                      Get Monthly Report
                    </>
                  )}
                </button>

                {monthly && (
                  <div className="mt-6 space-y-3">
                    <StatCard label="Calories Eaten" value={monthly?.totals?.eaten || 0} unit="kcal" color="text-orange-600" />
                    <StatCard label="Calories Burned" value={monthly?.totals?.burned || 0} unit="kcal" color="text-red-600" />
                    <StatCard label="Protein" value={monthly?.totals?.protein || 0} unit="g" color="text-red-500" />
                    <StatCard label="Carbs" value={monthly?.totals?.carbs || 0} unit="g" color="text-blue-500" />
                    <StatCard label="Fats" value={monthly?.totals?.fats || 0} unit="g" color="text-yellow-500" />
                  </div>
                )}

                {!monthly && !loadingMonthly && (
                  <div className="mt-6 text-center py-8 text-gray-400">
                    <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Select month to view report</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Tips Section */}
          <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              💡 Report Tips
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <span className="text-blue-500">•</span>
                <span>Daily reports help you stay consistent with your nutrition goals</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-500">•</span>
                <span>Weekly summaries show patterns and help identify areas for improvement</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Monthly overviews give you the big picture of your fitness journey</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Helper Component for Stat Cards
const StatCard = ({ label, value, unit, color }) => (
  <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
    <span className="text-sm text-gray-600">{label}</span>
    <span className={`text-lg font-bold ${color}`}>
      {value} <span className="text-xs font-normal text-gray-500">{unit}</span>
    </span>
  </div>
);

// Helper Component for Macro Bars
const MacroBar = ({ label, value, color, icon }) => (
  <div>
    <div className="flex items-center justify-between mb-1">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-xs font-medium text-gray-700">{label}</span>
      </div>
      <span className="text-sm font-bold text-gray-900">{value}g</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div 
        className={`${color} h-2 rounded-full transition-all duration-500`}
        style={{ width: `${Math.min((value / 200) * 100, 100)}%` }}
      ></div>
    </div>
  </div>
);

export default Reports;