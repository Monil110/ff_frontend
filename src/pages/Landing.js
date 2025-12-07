// import { Link } from "react-router-dom"; // For your actual app
import { Dumbbell, Flame, Calendar, CheckCircle } from "lucide-react";

// Temporary Link component for preview
const Link = ({ to, children, className }) => (
  <a href={to} className={className}>{children}</a>
);

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">
          Fit<span className="text-orange-500">Freak</span>
        </h1>

        <div className="space-x-3">
          <Link 
            to="/login" 
            className="px-5 py-2 text-gray-700 font-medium hover:text-gray-900 transition"
          >
            Login/SignUp
          </Link>

          <Link 
            to="/signup" 
            className="px-5 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition"
          >
            Download App
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <div className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-sm font-medium rounded-full mb-6">
              Fitness Tracker
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              The Fitness <span className="text-gray-400">Journey</span>
              <br />
              <span className="text-gray-900">Starts Here</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-xl">
              Transform your body and mind with personalized workout plans, 
              nutrition tracking, and expert coaching. Start your fitness journey today.
            </p>

            <Link
              to="/signup"
              className="inline-block px-8 py-4 bg-gray-900 text-white text-lg font-semibold rounded-xl hover:bg-gray-800 transition shadow-lg"
            >
              Get Started Free
            </Link>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative">
            {/* Mock Phone Frame */}
            <div className="relative mx-auto w-80 bg-white rounded-3xl shadow-2xl border-8 border-gray-900 overflow-hidden">
              {/* Phone Screen */}
              <div className="bg-gradient-to-br from-orange-50 to-white p-6 pb-8">
                
                {/* Greeting */}
                <div className="mb-6">
                  <p className="text-gray-600 text-sm mb-1">Hey, GymShark!</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">👋</span>
                    <button className="ml-auto">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Stats Card */}
                <div className="bg-white rounded-2xl p-4 shadow-lg mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Progress</p>
                      <h3 className="text-lg font-bold">5-Day Strength Boost</h3>
                    </div>
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="text-green-600 font-bold text-lg">60%</div>
                    </div>
                  </div>
                  
                  {/* Progress Chart */}
                  <div className="flex items-end justify-between h-24 gap-2 mb-4">
                    <div className="w-8 bg-gray-200 rounded-t" style={{height: '40%'}}></div>
                    <div className="w-8 bg-gray-200 rounded-t" style={{height: '55%'}}></div>
                    <div className="w-8 bg-gray-200 rounded-t" style={{height: '50%'}}></div>
                    <div className="w-8 bg-green-400 rounded-t" style={{height: '75%'}}></div>
                    <div className="w-8 bg-green-400 rounded-t" style={{height: '85%'}}></div>
                    <div className="w-8 bg-green-500 rounded-t" style={{height: '100%'}}></div>
                  </div>

                  {/* Couple Image */}
                    <div className="relative h-40 rounded-xl overflow-hidden mb-3">
                    <img 
                        src="/workoutpartner.jpg" 
                        alt="Workout Partner" 
                        className="w-full h-full object-cover"
                    />

                    {/* Overlay Text */}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="text-white text-center">
                        <p className="text-sm font-medium mb-1">Workout Partner</p>
                        <p className="text-xs opacity-80">Train Together</p>
                        </div>
                    </div>
                    </div>


                  <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium">
                    Get Started
                  </button>
                </div>

              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-8 top-24 bg-white rounded-2xl shadow-xl p-4 w-36">
              <div className="flex items-center gap-2">
                <img src="/cbum.jpg" alt="Chris Bumstead" className="w-10 h-10 rounded-full" />
                <div>
                  <p className="text-xs text-gray-600">Chris Bumstead</p>
                  <p className="text-xs text-gray-500">Coach</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 bottom-32 bg-white rounded-2xl shadow-xl p-3 w-32">
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-medium">Calories</span>
              </div>
              <p className="text-lg font-bold">180 kcal</p>
            </div>

            <div className="absolute -right-4 top-32 bg-white rounded-2xl shadow-xl p-3 w-36">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Dumbbell className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Leg Workouts</p>
                  <p className="text-xs text-gray-500">1h 30 min</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-8 bottom-40 bg-white rounded-2xl shadow-xl p-3 w-36">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-xs font-medium">Full body</p>
                  <p className="text-xs text-gray-500">Workout 75/45</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Why Choose FitFreak?</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Everything you need to achieve your fitness goals in one powerful app
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Track Workouts"
              desc="Record exercises, sets, reps, and calories. Stay consistent and see your progress grow." 
              icon={<Dumbbell className="w-8 h-8 text-orange-500" />}
            />

            <FeatureCard 
              title="Monitor Diet"
              desc="Log calories and macros daily. Understand your nutrition and reach your goals faster." 
              icon={<Flame className="w-8 h-8 text-orange-500" />}
            />

            <FeatureCard 
              title="Plan Schedule"
              desc="Never miss a workout. Organize your week and keep yourself accountable." 
              icon={<Calendar className="w-8 h-8 text-orange-500" />}
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-8 bg-gray-900 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Begin Your Journey?</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Join thousands of users who are already transforming their lives
        </p>

        <Link 
          to="/signup"
          className="inline-block px-10 py-4 bg-orange-500 text-white font-bold text-lg rounded-xl hover:bg-orange-600 transition shadow-xl"
        >
          Start Free Today
        </Link>
      </section>

    </div>
  );
}

function FeatureCard({ title, desc, icon }) {
  return (
    <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition border border-gray-100">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}