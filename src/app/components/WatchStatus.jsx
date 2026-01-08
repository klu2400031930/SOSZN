import { ArrowLeft, Watch, Battery, Heart, Signal, MapPin, Clock, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import Sidebar from './Sidebar';
export default function WatchStatus({ userData, onBack, onNavigate, onLogout }) {
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 flex">
      <Sidebar currentScreen="watchStatus" onNavigate={onNavigate} onLogout={onLogout}/>

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
          <div className="flex items-center gap-4">
            <Button onClick={onBack} variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5"/>
            </Button>
            <div>
              <h1 className="text-3xl font-black text-gray-900">Watch Status</h1>
              <p className="text-gray-600 flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Connected and Active
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-w-6xl mx-auto">
          {/* Hero Watch Display */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-12 text-white shadow-2xl mb-8">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-64 h-64 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-56 h-56 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center shadow-2xl">
                      <Watch className="w-32 h-32 text-white"/>
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 bg-green-500 w-12 h-12 rounded-full border-4 border-white flex items-center justify-center">
                    <Signal className="w-6 h-6 text-white"/>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div>
                  <h2 className="text-4xl font-black mb-2">SOSZN Watch</h2>
                  <p className="text-white/90 text-xl">Midnight Black Edition</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-white/80 text-sm mb-1">Battery Level</p>
                    <p className="text-3xl font-black">{userData.watchBattery}%</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-white/80 text-sm mb-1">Heart Rate</p>
                    <p className="text-3xl font-black">{userData.heartRate} BPM</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <Clock className="w-6 h-6"/>
                  <div>
                    <p className="text-sm text-white/80">Last Sync</p>
                    <p className="font-semibold">Just now</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Battery */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 p-3 rounded-xl">
                  <Battery className="w-6 h-6 text-green-600"/>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Battery</h3>
                  <p className="text-sm text-gray-600">Excellent condition</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current Level</span>
                  <span className="font-bold text-gray-900">{userData.watchBattery}%</span>
                </div>
                <Progress value={userData.watchBattery} className="h-3"/>
                <p className="text-xs text-gray-500">Estimated: 2 days 8 hours remaining</p>
              </div>
            </div>

            {/* Heart Rate */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-100 p-3 rounded-xl">
                  <Heart className="w-6 h-6 text-red-600"/>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Heart Rate</h3>
                  <p className="text-sm text-gray-600">Normal range</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-center">
                  <p className="text-4xl font-black text-gray-900">{userData.heartRate}</p>
                  <p className="text-sm text-gray-600">BPM</p>
                </div>
                <div className="bg-red-50 rounded-lg p-2">
                  <div className="flex justify-between text-xs text-red-900">
                    <span>Resting: 65</span>
                    <span>Peak: 142</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Signal Strength */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <Signal className="w-6 h-6 text-blue-600"/>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Signal</h3>
                  <p className="text-sm text-gray-600">Excellent</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-8 bg-blue-600 rounded"></div>
                  <div className="w-1 h-10 bg-blue-600 rounded"></div>
                  <div className="w-1 h-12 bg-blue-600 rounded"></div>
                  <div className="w-1 h-14 bg-blue-600 rounded"></div>
                  <div className="w-1 h-16 bg-blue-600 rounded"></div>
                </div>
                <p className="text-xs text-gray-500">GPS & LTE connected</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Watch Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-teal-100 p-3 rounded-xl">
                  <Zap className="w-6 h-6 text-teal-600"/>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Emergency SOS</h4>
                  <p className="text-sm text-gray-600">
                    5-second hold activation. Instantly alerts police, hospitals, and emergency contacts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-cyan-100 p-3 rounded-xl">
                  <MapPin className="w-6 h-6 text-cyan-600"/>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Live GPS Tracking</h4>
                  <p className="text-sm text-gray-600">
                    Real-time location updates every second for maximum safety coverage.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <Signal className="w-6 h-6 text-purple-600"/>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Offline SOS Mode</h4>
                  <p className="text-sm text-gray-600">
                    Even without internet, watch sends SMS alerts to emergency contacts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-pink-100 p-3 rounded-xl">
                  <Heart className="w-6 h-6 text-pink-600"/>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Health Monitoring</h4>
                  <p className="text-sm text-gray-600">
                    Continuous heart rate tracking and health alerts for unusual patterns.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Today */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border-2 border-teal-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Today's Activity</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-4 text-center">
                <div className="text-3xl font-black text-teal-600 mb-1">8,547</div>
                <p className="text-sm text-gray-600">Steps</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <div className="text-3xl font-black text-cyan-600 mb-1">12.3</div>
                <p className="text-sm text-gray-600">km Traveled</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <div className="text-3xl font-black text-blue-600 mb-1">6.5</div>
                <p className="text-sm text-gray-600">Hours Active</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <div className="text-3xl font-black text-purple-600 mb-1">425</div>
                <p className="text-sm text-gray-600">Calories Burned</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
