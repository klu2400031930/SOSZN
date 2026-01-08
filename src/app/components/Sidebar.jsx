import { Home, Map, AlertCircle, Compass, Watch, Trophy, User, LogOut, Shield } from 'lucide-react';
import { Button } from './ui/button';
export default function Sidebar({ currentScreen, onNavigate, onLogout }) {
    const menuItems = [
        { id: 'touristDashboard', icon: Home, label: 'Dashboard' },
        { id: 'liveMap', icon: Map, label: 'Live Map' },
        { id: 'emergency', icon: AlertCircle, label: 'Emergency' },
        { id: 'explorePlaces', icon: Compass, label: 'Explore' },
        { id: 'watchStatus', icon: Watch, label: 'Watch' },
        { id: 'gamification', icon: Trophy, label: 'Rewards' },
        { id: 'profile', icon: User, label: 'Profile' },
    ];
    return (<div className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col shadow-lg">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="lg:flex items-center gap-3 hidden">
          <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-2 rounded-xl">
            <Shield className="w-6 h-6 text-white"/>
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900">SOSZN</h1>
            <p className="text-xs text-gray-500">Safety First</p>
          </div>
        </div>
        <div className="lg:hidden flex justify-center">
          <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-2 rounded-xl">
            <Shield className="w-6 h-6 text-white"/>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 space-y-2 px-3">
        {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (<button key={item.id} onClick={() => onNavigate(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'}`}>
              <Icon className="w-5 h-5 flex-shrink-0"/>
              <span className="hidden lg:block font-medium">{item.label}</span>
            </button>);
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-200">
        <Button onClick={onLogout} variant="ghost" className="w-full justify-start text-red-600 hover:bg-red-50">
          <LogOut className="w-5 h-5 lg:mr-3"/>
          <span className="hidden lg:block">Logout</span>
        </Button>
      </div>
    </div>);
}
