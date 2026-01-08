import { Home, Map, AlertCircle, Compass, Watch, Trophy, User, LogOut, MapPin, Battery, Heart, Shield, Clock, Navigation, Award, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
export default function TouristDashboard({ userData, onNavigate, onLogout }) {
  const menuItems = [
    { id: 'touristDashboard', icon: Home, label: 'Dashboard' },
    { id: 'liveMap', icon: Map, label: 'Live Map' },
    { id: 'emergency', icon: AlertCircle, label: 'Emergency' },
    { id: 'explorePlaces', icon: Compass, label: 'Explore' },
    { id: 'watchStatus', icon: Watch, label: 'Watch' },
    { id: 'gamification', icon: Trophy, label: 'Rewards' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];
  return (<div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
    <div className="flex h-screen">
      {/* Left Sidebar */}
      <div className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col shadow-lg">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="lg:flex items-center gap-3 hidden">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-2 rounded-xl">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900">SOSZN</h1>
              <p className="text-xs text-gray-500">Safety First</p>
            </div>
          </div>
          <div className="lg:hidden flex justify-center">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-2 rounded-xl">
              <Shield className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 space-y-2 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === 'touristDashboard';
            return (<button key={item.id} onClick={() => onNavigate(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
              ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-100'}`}>
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="hidden lg:block font-medium">{item.label}</span>
            </button>);
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-gray-200">
          <Button onClick={onLogout} variant="ghost" className="w-full justify-start text-red-600 hover:bg-red-50">
            <LogOut className="w-5 h-5 lg:mr-3" />
            <span className="hidden lg:block">Logout</span>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-black text-gray-900">
                Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {userData.name.split(' ')[0]} 👋
              </h2>
              <p className="text-gray-600 flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4" />
                {userData.city}, {userData.country}
                <span className="ml-4 inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  System Active
                </span>
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-teal-100 to-cyan-100 px-4 py-2 rounded-xl">
                <p className="text-sm text-teal-700 font-semibold">Safety Score: {userData.safetyPoints}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="p-8 space-y-8">
          {/* Row 1 - Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Safety Status Card */}
            <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <Shield className="w-8 h-8" />
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  Active
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Safe Zone</h3>
              <p className="text-white/90 text-sm">
                You are currently in a safe area
              </p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-xs text-white/80">Emergency services nearby</p>
              </div>
            </div>

            {/* Watch Status Card */}
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:scale-105" onClick={() => onNavigate('watchStatus')}>
              <div className="flex items-center justify-between mb-4">
                <Watch className="w-8 h-8" />
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  Connected
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{userData.watchBattery}%</h3>
              <p className="text-white/90 text-sm mb-3">Watch Battery</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Battery className="w-4 h-4" />
                  <span className="text-white/80">Charging not needed</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Heart className="w-4 h-4" />
                  <span className="text-white/80">{userData.heartRate} BPM</span>
                </div>
              </div>
            </div>

            {/* Live Location Card */}
            <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:scale-105" onClick={() => onNavigate('liveMap')}>
              <div className="flex items-center justify-between mb-4">
                <Navigation className="w-8 h-8" />
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold animate-pulse">
                  Live
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Tracking</h3>
              <p className="text-white/90 text-sm mb-3">Every second</p>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4" />
                <span className="text-white/80">Last updated: Just now</span>
              </div>
            </div>

            {/* Gamification Card */}
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:scale-105" onClick={() => onNavigate('gamification')}>
              <div className="flex items-center justify-between mb-4">
                <Trophy className="w-8 h-8" />
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  #{userData.rank}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{userData.level}</h3>
              <p className="text-white/90 text-sm mb-3">{userData.safetyPoints} points</p>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="text-white/80">+150 this week</span>
              </div>
            </div>
          </div>

          {/* Row 2 - Emergency SOS */}
          <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-10 h-10" />
                  <h3 className="text-3xl font-black">Emergency SOS</h3>
                </div>
                <p className="text-white/90 text-lg">
                  Press and hold for 5 seconds to trigger emergency alert
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Instantly alerts police and hospitals</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Notifies emergency contacts</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Shares live location</span>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => onNavigate('emergency')}
                className="w-48 h-48 rounded-full bg-white hover:bg-red-50 text-red-600 shadow-2xl hover:shadow-3xl transition-all hover:scale-105 flex flex-col items-center justify-center border-4 border-red-100 cursor-pointer z-10"
              >
                <AlertCircle className="w-16 h-16 mb-2" />
                <span className="text-xl font-black">SOS</span>
                <span className="text-xs font-bold uppercase mt-1">Tap to Open</span>
              </Button>
            </div>
          </div>

          {/* Row 3 - Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div onClick={() => onNavigate('liveMap')} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-teal-300">
              <div className="flex items-center gap-4">
                <div className="bg-teal-100 p-3 rounded-xl">
                  <Map className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">View Map</h4>
                  <p className="text-sm text-gray-600">See safe zones</p>
                </div>
              </div>
            </div>

            <div onClick={() => onNavigate('explorePlaces')} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-emerald-300">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <Compass className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Explore Places</h4>
                  <p className="text-sm text-gray-600">Nearby attractions</p>
                </div>
              </div>
            </div>

            <div onClick={() => onNavigate('profile')} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-purple-300">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <User className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">My Profile</h4>
                  <p className="text-sm text-gray-600">Update details</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 4 - Safety Tips */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Safety Tips</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-200">
                <p className="font-semibold text-teal-900 mb-2">🛡️ Stay Alert</p>
                <p className="text-sm text-teal-700">
                  You're entering a busy area. Keep your belongings secure.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                <p className="font-semibold text-blue-900 mb-2">👮 Police Nearby</p>
                <p className="text-sm text-blue-700">
                  Police patrol station is 0.3 miles away from your location.
                </p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200">
                <p className="font-semibold text-emerald-900 mb-2">💚 Share Location</p>
                <p className="text-sm text-emerald-700">
                  Your location is being shared with emergency contacts.
                </p>
              </div>
            </div>
          </div>

          {/* Achievement Badge */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-xl">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">New Achievement Unlocked!</h4>
                  <p className="text-gray-600">You've reached {userData.level} status</p>
                </div>
              </div>
              <Button onClick={() => onNavigate('gamification')} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                View Rewards
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>);
}
