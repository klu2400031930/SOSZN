import { ArrowLeft, User, Mail, Phone, MapPin, Users, Edit, Shield } from 'lucide-react';
import { Button } from './ui/button';
import Sidebar from './Sidebar';
export default function ProfilePage({ userData, onBack, onNavigate, onLogout }) {
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 flex">
      <Sidebar currentScreen="profile" onNavigate={onNavigate} onLogout={onLogout}/>

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
          <div className="flex items-center gap-4">
            <Button onClick={onBack} variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5"/>
            </Button>
            <div>
              <h1 className="text-3xl font-black text-gray-900">My Profile</h1>
              <p className="text-gray-600">Manage your personal information and settings</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-w-5xl mx-auto">
          {/* Profile Header Card */}
          <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-3xl p-12 text-white shadow-2xl mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white text-6xl">
                👤
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-4xl font-black mb-2">{userData.name}</h2>
                <p className="text-white/90 text-xl mb-4">{userData.email}</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                    {userData.level}
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                    {userData.safetyPoints} Points
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                    Rank #{userData.rank}
                  </div>
                </div>
              </div>

              <Button className="bg-white text-teal-600 hover:bg-white/90">
                <Edit className="w-4 h-4 mr-2"/>
                Edit Profile
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Personal Information */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h3>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-semibold text-gray-600 mb-2 block">Full Name</label>
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                        <User className="w-5 h-5 text-gray-400"/>
                        <span className="text-gray-900">{userData.name}</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-600 mb-2 block">Age</label>
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                        <User className="w-5 h-5 text-gray-400"/>
                        <span className="text-gray-900">{userData.age} years</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-600 mb-2 block">Gender</label>
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                        <User className="w-5 h-5 text-gray-400"/>
                        <span className="text-gray-900 capitalize">{userData.gender}</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-600 mb-2 block">Phone Number</label>
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                        <Phone className="w-5 h-5 text-gray-400"/>
                        <span className="text-gray-900">{userData.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-600 mb-2 block">Email Address</label>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <Mail className="w-5 h-5 text-gray-400"/>
                      <span className="text-gray-900">{userData.email}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-semibold text-gray-600 mb-2 block">Country</label>
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                        <MapPin className="w-5 h-5 text-gray-400"/>
                        <span className="text-gray-900">{userData.country}</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-600 mb-2 block">Current City</label>
                      <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                        <MapPin className="w-5 h-5 text-gray-400"/>
                        <span className="text-gray-900">{userData.city}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contacts */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-red-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-red-100 p-3 rounded-xl">
                    <Users className="w-6 h-6 text-red-600"/>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Emergency Contacts</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-red-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-red-900 mb-2">Primary Contact</p>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-red-600"/>
                      <span className="text-gray-900 font-medium">{userData.emergencyContact1}</span>
                    </div>
                  </div>

                  {userData.emergencyContact2 && (<div className="bg-red-50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-red-900 mb-2">Secondary Contact</p>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-red-600"/>
                        <span className="text-gray-900 font-medium">{userData.emergencyContact2}</span>
                      </div>
                    </div>)}

                  <Button variant="outline" className="w-full border-red-300 text-red-700 hover:bg-red-50">
                    <Edit className="w-4 h-4 mr-2"/>
                    Update Emergency Contacts
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Account Status */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-gray-900 mb-4">Account Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                    <span className="text-sm text-green-900">Verified</span>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-teal-50 rounded-xl">
                    <span className="text-sm text-teal-900">Watch Connected</span>
                    <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                    <span className="text-sm text-blue-900">Premium Member</span>
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Safety Score */}
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-200">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-teal-600"/>
                  <h3 className="font-bold text-gray-900">Safety Score</h3>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-black text-teal-600 mb-2">95</div>
                  <p className="text-sm text-gray-600">Excellent safety behavior</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <Button onClick={() => onNavigate('watchStatus')} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  View Watch Status
                </Button>
                <Button onClick={() => onNavigate('gamification')} className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                  View Rewards
                </Button>
                <Button variant="outline" className="w-full">
                  <Edit className="w-4 h-4 mr-2"/>
                  Edit Profile
                </Button>
              </div>

              {/* Privacy Notice */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <p className="text-xs text-blue-900">
                  <strong>Privacy:</strong> Your personal information is encrypted and shared with emergency services only during active SOS alerts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
