import { User, Shield, Building2, ArrowLeft, Watch, Home } from 'lucide-react';
import { Button } from './ui/button';
export default function RoleSelection({ onRoleSelect, onBack }) {
    const roles = [
        {
            id: 'tourist',
            icon: User,
            title: 'Tourist / Self User',
            description: 'For travelers using SOSZN for safety, tracking, and emergency support.',
            color: 'from-teal-500 to-emerald-500',
            bgColor: 'bg-teal-50',
            iconBg: 'bg-teal-100',
            iconColor: 'text-teal-600',
        },
        {
            id: 'local',
            icon: Home,
            title: 'Local Resident',
            description: 'For locals who want daily safety and emergency protection.',
            color: 'from-cyan-500 to-blue-500',
            bgColor: 'bg-cyan-50',
            iconBg: 'bg-cyan-100',
            iconColor: 'text-cyan-600',
        },
        {
            id: 'police',
            icon: Shield,
            title: 'Police Authority',
            description: 'For police teams managing emergency alerts and responding to SOS incidents.',
            color: 'from-blue-600 to-indigo-600',
            bgColor: 'bg-blue-50',
            iconBg: 'bg-blue-100',
            iconColor: 'text-blue-600',
        },
        {
            id: 'hospital',
            icon: Building2,
            title: 'Hospital Authority',
            description: 'For hospitals preparing emergency care and receiving live SOS alerts.',
            color: 'from-red-500 to-pink-500',
            bgColor: 'bg-red-50',
            iconBg: 'bg-red-100',
            iconColor: 'text-red-600',
        },
    ];
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 min-h-screen px-8 py-12">
        {/* Header */}
        <div className="max-w-6xl mx-auto mb-12">
          <Button onClick={onBack} variant="ghost" className="mb-8 hover:bg-white/50">
            <ArrowLeft className="w-4 h-4 mr-2"/>
            Back
          </Button>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-3 rounded-xl shadow-lg">
                <Watch className="w-8 h-8 text-white"/>
              </div>
              <div>
                <h1 className="text-5xl font-black text-gray-900">SOSZN</h1>
                <p className="text-lg text-gray-600">When Seconds Matter</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-gray-800">
                Your safety journey starts here
              </h2>
              <p className="text-lg text-gray-600">
                Connect your watch, set up your profile, and explore safely.
              </p>
            </div>
          </div>
        </div>

        {/* Role Cards */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-700 mb-6">
            Choose Your Role
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roles.map((role) => {
            const Icon = role.icon;
            return (<div key={role.id} className={`${role.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-105 border border-white/50`} onClick={() => onRoleSelect(role.id)}>
                  <div className="flex items-start gap-6">
                    <div className={`${role.iconBg} p-4 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${role.iconColor}`}/>
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {role.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {role.description}
                      </p>
                      
                      <Button className={`mt-4 bg-gradient-to-r ${role.color} text-white hover:opacity-90 shadow-md`}>
                        Continue
                      </Button>
                    </div>
                  </div>
                </div>);
        })}
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-white/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-8 h-8 text-teal-600"/>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Live Tracking</h4>
                <p className="text-sm text-gray-600">Real-time location monitoring for your safety</p>
              </div>
              
              <div>
                <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Watch className="w-8 h-8 text-cyan-600"/>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Emergency SOS</h4>
                <p className="text-sm text-gray-600">5-second hold to alert authorities instantly</p>
              </div>
              
              <div>
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building2 className="w-8 h-8 text-emerald-600"/>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Instant Alerts</h4>
                <p className="text-sm text-gray-600">Immediate notification to emergency services</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 py-8 text-center">
        <p className="text-gray-500 text-sm">
          © SOSZN Emergency Systems • Trusted worldwide
        </p>
      </div>
    </div>);
}
