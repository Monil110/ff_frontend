import { useEffect, useState } from "react";
import { getByUid } from "../services/userService";
import { 
  Flame, 
  TrendingUp, 
  Dumbbell, 
  Apple, 
  Calendar, 
  Activity,
  Beef,
  Wheat,
  Droplet,
  ChevronRight,
  Clock,
  Target
} from "lucide-react";
import { useAuthContext } from "../context/AuthContext";
import { getDashboard } from "../services/dashboardService";
import NavBar from "../components/NavBar";

const Dashboard = () => {
  const { uid } = useAuthContext();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    if (!uid) return;

    const fetchDashboard = async () => {
      try {
        // dashboard
        const res = await getDashboard(uid);
        setData(res.data);

        // user details
        const userRes = await getByUid(uid);
        setFirstName(userRes.data.firstName || "");
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [uid]);

  if (loading) {
    return (
      <>
        <NavBar />
        <div className="flex items-center justify-center min-h-screen bg-white">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </>
    );
  }

  if (!data) {
    return (
      <>
        <NavBar />
        <div className="flex items-center justify-center min-h-screen bg-white">
          <div className="text-center">
            <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No data available</h3>
            <p className="text-gray-500">Start tracking your fitness journey to see your dashboard</p>
          </div>
        </div>
      </>
    );
  }

  // Calculate net calories
  const netCalories = (data.todayCalories?.eaten ?? 0) - (data.todayCalories?.burned ?? 0);
  const calorieGoal = 2000; // You can make this dynamic based on user profile
  const calorieProgress = ((data.todayCalories?.eaten ?? 0) / calorieGoal) * 100;
  

  return (
    <>
      <NavBar />

      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
             Welcome, {firstName || "User"} 👋
            </h1>
            <p className="text-gray-600">Here's your fitness summary for today</p>
          </div>

          {/* Top Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            
            {/* Calories Eaten Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Flame className="w-6 h-6 text-blue-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-gray-600 text-sm mb-1">Calories Eaten</p>
              <p className="text-3xl font-bold text-gray-900">{data.todayCalories?.eaten ?? 0}</p>
              <div className="mt-4 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(calorieProgress, 100)}%` }}
                ></div>
              </div>
              <p className="text-gray-500 text-xs mt-2">Goal: {calorieGoal} cal</p>
            </div>

            {/* Calories Burned Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Activity className="w-6 h-6 text-gray-700" />
                </div>
                <Target className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-gray-600 text-sm mb-1">Calories Burned</p>
              <p className="text-3xl font-bold text-gray-900">{data.todayCalories?.burned ?? 0}</p>
              <div className="mt-4">
                <p className="text-gray-500 text-xs">
                  Net: {netCalories > 0 ? '+' : ''}{netCalories} cal
                </p>
              </div>
            </div>

            {/* Macros Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Apple className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-3">Today's Macros</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Beef className="w-4 h-4" />
                    <span>Protein</span>
                  </div>
                  <span className="font-bold text-gray-900">{data.macros?.protein ?? 0}g</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Wheat className="w-4 h-4" />
                    <span>Carbs</span>
                  </div>
                  <span className="font-bold text-gray-900">{data.macros?.carbs ?? 0}g</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Droplet className="w-4 h-4" />
                    <span>Fats</span>
                  </div>
                  <span className="font-bold text-gray-900">{data.macros?.fats ?? 0}g</span>
                </div>
              </div>
            </div>
          </div>

          {/* Two Columns: Workouts + Diet */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

            {/* Recent Workouts */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gray-900 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Dumbbell className="w-6 h-6" />
                    <h3 className="text-lg font-bold">Recent Workouts</h3>
                  </div>
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    {data.recentWorkouts?.length ?? 0}
                  </span>
                </div>
              </div>
              
              <div className="p-5">
                {!data.recentWorkouts || data.recentWorkouts.length === 0 ? (
                  <div className="text-center py-8">
                    <Dumbbell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">No workouts logged yet</p>
                    <p className="text-gray-400 text-xs mt-1">Start tracking your exercises!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {data.recentWorkouts.map((w) => (
                      <div 
                        key={w._id} 
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Dumbbell className="w-5 h-5 text-gray-700" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{w.exercise}</p>
                            <p className="text-sm text-gray-500">{w.calories ?? 0} calories</p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recent Diet */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gray-900 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Apple className="w-6 h-6" />
                    <h3 className="text-lg font-bold">Recent Meals</h3>
                  </div>
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    {data.recentDiet?.length ?? 0}
                  </span>
                </div>
              </div>
              
              <div className="p-5">
                {!data.recentDiet || data.recentDiet.length === 0 ? (
                  <div className="text-center py-8">
                    <Apple className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">No meals logged yet</p>
                    <p className="text-gray-400 text-xs mt-1">Start tracking your nutrition!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {data.recentDiet.map((d) => (
                      <div 
                        key={d._id} 
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Apple className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{d.food}</p>
                            <p className="text-sm text-gray-500">{d.calories ?? 0} calories</p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Upcoming Schedule */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="bg-gray-900 p-5 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6" />
                  <h3 className="text-lg font-bold">Upcoming Schedule</h3>
                </div>
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                  {data.upcomingSchedule?.length ?? 0}
                </span>
              </div>
            </div>
            
            <div className="p-5">
              {!data.upcomingSchedule || data.upcomingSchedule.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No upcoming tasks</p>
                  <p className="text-gray-400 text-xs mt-1">Schedule your workouts and activities!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.upcomingSchedule.map((s) => (
                    <div 
                      key={s._id} 
                      className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-all hover:bg-gray-100"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                      <p className="font-semibold text-gray-900 mb-2">{s.task}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{s.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats Footer */}
          <div className="mt-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Tips</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Flame className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-1">Stay Consistent</p>
                  <p className="text-gray-600">Log your meals and workouts daily for best results</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-4 h-4 text-gray-700" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-1">Set Goals</p>
                  <p className="text-gray-600">Define your fitness targets and track progress</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-1">Stay Active</p>
                  <p className="text-gray-600">Balance your nutrition with regular exercise</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;
