import { Building2, AlertCircle, User, Clock, LogOut, Bell, Navigation, Activity, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Suspense, lazy, useState } from 'react';
const GoogleMapFrame = lazy(() => import('./GoogleMapFrame'));

export default function HospitalDashboard({ userData, onLogout }) {
  const stationName = userData?.stationName || "City General Hospital";
  const officerName = userData?.officerInCharge || "Dr. Sarah Smith";
  /* Interactive State for Patients */
  const [patients, setPatients] = useState([
    {
      id: 'EMR-5024',
      age: 28,
      gender: 'Female',
      emergencyType: 'SOS Alert',
      eta: '4 min',
      status: 'Incoming',
      roomPrepared: false,
      teamNotified: false
    },
    {
      id: 'EMR-5023',
      age: 35,
      gender: 'Male',
      emergencyType: 'SOS Alert',
      eta: '7 min',
      status: 'Preparing',
      roomPrepared: true,
      teamNotified: false
    },
    {
      id: 'EMR-5022',
      age: 22,
      gender: 'Female',
      emergencyType: 'SOS Alert',
      eta: '12 min',
      status: 'En Route',
      roomPrepared: false,
      teamNotified: false
    },
  ]);

  const handlePrepareRoom = (id) => {
    setPatients(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, status: 'Preparing', roomPrepared: true };
      }
      return p;
    }));
  };

  const handleNotifyTeam = (id) => {
    setPatients(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, teamNotified: true };
      }
      return p;
    }));
    // Could add toast here
    alert(`Emergency Team notified for Case ${id}`);
  };
  return (<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
    {/* Top Bar */}
    <div className="bg-white border-b-2 border-blue-200 px-8 py-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900">Hospital Emergency Portal</h1>
            <p className="text-blue-600 font-semibold">City General Hospital • Emergency Department</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 border-r border-slate-200 pr-6">
            <div className="flex flex-col items-end">
              <span className="text-sm font-semibold">{stationName}</span>
              <span className="text-xs text-slate-500">{officerName}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-green-100 border-2 border-green-500 px-4 py-2 rounded-xl">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-600 animate-pulse" />
                <span className="text-green-700 font-semibold">Emergency Status: ACTIVE</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative text-slate-600 hover:text-teal-600">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
            <Button variant="ghost" size="icon" className="text-slate-600 hover:text-teal-600">
              <Settings className="w-5 h-5" />
            </Button>
            <Button onClick={onLogout} variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50">
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>

    <div className="p-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-red-200">
          <div className="flex items-center justify-between">
            <AlertCircle className="w-10 h-10 text-red-500" />
            <div className="text-right">
              <p className="text-4xl font-black text-gray-900">{patients.length}</p>
              <p className="text-sm text-red-600 font-semibold">Incoming SOS</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <Navigation className="w-10 h-10 text-blue-500" />
            <div className="text-right">
              <p className="text-4xl font-black text-gray-900">2</p>
              <p className="text-sm text-blue-600 font-semibold">En Route</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200">
          <div className="flex items-center justify-between">
            <Building2 className="w-10 h-10 text-green-500" />
            <div className="text-right">
              <p className="text-4xl font-black text-gray-900">8</p>
              <p className="text-sm text-green-600 font-semibold">Rooms Available</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-200">
          <div className="flex items-center justify-between">
            <Clock className="w-10 h-10 text-purple-500" />
            <div className="text-right">
              <p className="text-4xl font-black text-gray-900">4.2</p>
              <p className="text-sm text-purple-600 font-semibold">Avg ETA (min)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Incoming Patient Queue */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-blue-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-600" />
            Incoming Emergency Patients
          </h2>

          <div className="space-y-4">
            {patients.map((patient) => (<div key={patient.id} className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-xl p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-black text-gray-900 text-lg mb-1">
                    Case {patient.id}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-700">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{patient.gender}, {patient.age} years</span>
                    </div>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold text-sm ${patient.status === 'Incoming'
                  ? 'bg-red-500 text-white'
                  : patient.status === 'Preparing'
                    ? 'bg-amber-500 text-white'
                    : 'bg-blue-500 text-white'}`}>
                  {patient.status}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white rounded-lg p-3 border border-red-200">
                  <p className="text-xs text-gray-600 mb-1">Emergency Type</p>
                  <p className="font-semibold text-gray-900">{patient.emergencyType}</p>
                </div>
                <div className="bg-white rounded-lg p-3 border border-blue-200">
                  <p className="text-xs text-gray-600 mb-1">Estimated Arrival</p>
                  <p className="font-semibold text-blue-600 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {patient.eta}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={() => handlePrepareRoom(patient.id)}
                  disabled={patient.roomPrepared}
                  className={`${patient.roomPrepared ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} text-white transition-colors`}
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  {patient.roomPrepared ? 'Room Ready' : 'Prepare Room'}
                </Button>

                <Button
                  onClick={() => handleNotifyTeam(patient.id)}
                  disabled={patient.teamNotified}
                  variant={patient.teamNotified ? "ghost" : "outline"}
                  className={`${patient.teamNotified ? 'bg-green-50 text-green-700 border-green-200' : 'border-blue-500 text-blue-700 hover:bg-blue-50'}`}
                >
                  <Bell className="w-4 h-4 mr-2" />
                  {patient.teamNotified ? 'Team Notified' : 'Notify Team'}
                </Button>
              </div>
            </div>))}
          </div>
        </div>

        {/* Emergency Map */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-cyan-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Navigation className="w-6 h-6 text-cyan-600" />
            Emergency Location Map
          </h2>

          <div className="relative h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl overflow-hidden border-2 border-cyan-200">
            <Suspense fallback={<div className="flex items-center justify-center h-full text-blue-500">Loading City Map...</div>}>
              <GoogleMapFrame
                center={[40.7128, -74.0060]}
                zoom={13}
                showUserLocation={true}
              />
            </Suspense>
            {/* Hospital Marker Overlay */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="bg-blue-600 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center border-4 border-white animate-pulse">
                <Building2 className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-600 rounded-full"></div>
              <span className="text-sm text-gray-700">Critical (4 min)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-amber-600 rounded-full"></div>
              <span className="text-sm text-gray-700">Urgent (7 min)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
              <span className="text-sm text-gray-700">Standard (12 min)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Summary */}
      <div className="mt-8 bg-white rounded-2xl p-8 shadow-xl border-2 border-green-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Today's Emergency Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 text-center border border-blue-200">
            <p className="text-5xl font-black text-blue-600 mb-2">34</p>
            <p className="text-gray-700 font-semibold">Patients Handled</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 text-center border border-green-200">
            <p className="text-5xl font-black text-green-600 mb-2">5.8 min</p>
            <p className="text-gray-700 font-semibold">Avg Treatment Prep Time</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 text-center border border-purple-200">
            <p className="text-5xl font-black text-purple-600 mb-2">{patients.length}</p>
            <p className="text-gray-700 font-semibold">Active Emergencies</p>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-8 bg-blue-100 border-2 border-blue-300 rounded-2xl p-6">
        <p className="text-blue-900">
          <strong>Medical Privacy:</strong> Patient data is only visible for active emergency cases.
          All information is encrypted and handled according to HIPAA compliance standards.
        </p>
      </div>
    </div>
  </div>);
}
