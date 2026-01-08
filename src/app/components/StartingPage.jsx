import { Watch, MapPin, Shield, PhoneCall, Heart } from 'lucide-react';
import { Button } from './ui/button';
export default function StartingPage({ onRoleSelect, onAdminAccess }) {
  return (<div className="min-h-screen bg-gradient-to-br from-teal-400 via-cyan-300 to-emerald-300 relative overflow-hidden">
    {/* Decorative Background Elements */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-20 left-10 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-200/20 rounded-full blur-3xl"></div>
    </div>

    <div className="relative z-10 min-h-screen flex items-center justify-center px-8 py-12">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Side - Main Content */}
        <div className="space-y-8">
          {/* Branding */}
          <div className="space-y-3">
            <h1 className="text-7xl font-black text-white tracking-tight drop-shadow-lg">
              SOSZN
            </h1>
            <p className="text-2xl text-white/90 font-medium">
              When Seconds Matter
            </p>
          </div>

          {/* Description */}
          <p className="text-lg text-white/80 leading-relaxed max-w-lg">
            A smart safety platform designed for tourists and emergency responders —
            helping you stay protected wherever you go.
          </p>

          {/* Primary Action Card */}
          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-semibold text-white/90">
              Choose Your Journey
            </h2>

            <Button onClick={onRoleSelect} size="lg" className="w-full max-w-md h-auto py-6 bg-white hover:bg-white/90 text-teal-600 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-4">
                <div className="bg-teal-100 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-teal-600" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">Get Started</div>
                  <div className="text-sm text-teal-600/70">
                    Begin your safety journey
                  </div>
                </div>
              </div>
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
              <Shield className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-sm text-white/90 font-medium">Secure</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
              <MapPin className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-sm text-white/90 font-medium">Real-time</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
              <Heart className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-sm text-white/90 font-medium">Trusted</p>
            </div>
          </div>
        </div>

        {/* Right Side - Visual Illustration */}
        <div className="relative hidden lg:block">
          <div className="relative w-full h-[600px] flex items-center justify-center">
            {/* Central Device */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-white rounded-3xl shadow-2xl p-8 w-64 h-80 flex flex-col items-center justify-center space-y-6">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl p-6 shadow-lg">
                  <Watch className="w-16 h-16 text-white" />
                </div>
                <div className="text-center space-y-2">
                  <p className="font-bold text-gray-800">SOSZN Watch</p>
                  <p className="text-sm text-gray-500">Connected & Protected</p>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-teal-500 rounded-full animate-pulse delay-150"></div>
                  <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse delay-300"></div>
                </div>
              </div>
            </div>

            {/* Connection Lines & Icons */}
            {/* Police Icon - Top Right */}
            <div className="absolute top-12 right-20 bg-white rounded-2xl shadow-xl p-4 animate-float">
              <Shield className="w-10 h-10 text-blue-600" />
              <p className="text-xs font-semibold text-gray-700 mt-2">Police</p>
            </div>

            {/* Hospital Icon - Bottom Right */}
            <div className="absolute bottom-12 right-20 bg-white rounded-2xl shadow-xl p-4 animate-float-delayed">
              <PhoneCall className="w-10 h-10 text-red-500" />
              <p className="text-xs font-semibold text-gray-700 mt-2">Hospital</p>
            </div>

            {/* Live Tracking Badge - Top Left */}
            <div className="absolute top-20 left-10 bg-white rounded-2xl shadow-xl px-4 py-3 animate-float">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-semibold text-gray-700">Live Tracking</span>
              </div>
            </div>

            {/* SOS Badge - Bottom Left */}
            <div className="absolute bottom-20 left-10 bg-white rounded-2xl shadow-xl px-4 py-3 animate-float-delayed">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-gray-700">Instant Alerts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Footer */}
    <div className="absolute bottom-8 left-0 right-0 text-center z-50">
      <p className="text-white/70 text-sm">
        Secure • Real-time • Trusted by safety professionals
      </p>
      <button
        onClick={onAdminAccess}
        className="mt-4 text-white/40 text-xs hover:text-white/80 transition-colors cursor-pointer uppercase tracking-widest"
      >
        Admin Portal
      </button>
    </div>

    <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 1s;
        }
      `}</style>
  </div>);
}
