import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Shield, AlertTriangle, Users, Map as MapIcon, LogOut, Bell, Search, Filter, Radio, ChevronRight, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const GoogleMapFrame = lazy(() => import('./GoogleMapFrame'));

export default function PoliceDashboard({ userData, onLogout }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [activeAlerts, setActiveAlerts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [mapCenter, setMapCenter] = useState([40.7128, -74.0060]);
    const [selectedAlert, setSelectedAlert] = useState(null);
    const [dispatchMessage, setDispatchMessage] = useState('');

    const handleTrack = (alert) => {
        // Robust check for valid coordinates
        const lat = parseFloat(alert.location.lat);
        const lng = parseFloat(alert.location.lng);

        if (!isNaN(lat) && !isNaN(lng) && (lat !== 0 || lng !== 0)) {
            setMapCenter([lat, lng]);
            window.open(`https://maps.google.com/?q=${lat},${lng}`, '_blank');
        } else {
            // Warn if coordinates are 0,0 (Ocean) or invalid
            alert("⚠️ Usage Warning: Tourist GPS signal was denied or unavailable. Location defaults to 0,0.");
        }
    };

    const handleDispatch = () => {
        setTimeout(() => {
            // Exact requested message
            setDispatchMessage('Dispatch Unit Sent Successfully to Location');
            setTimeout(() => {
                setDispatchMessage('');
                setSelectedAlert(null);
            }, 3000); // 3 seconds to read
        }, 500);
    };

    // Poll for Active Alerts
    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/active-alerts');
                const data = await res.json();
                setActiveAlerts(data);
                setIsLoading(false);
            } catch (err) {
                console.error("Error fetching alerts:", err);
            }
        };

        fetchAlerts();
        const interval = setInterval(fetchAlerts, 5000); // Poll every 5s
        return () => clearInterval(interval);
    }, []);

    const emergencyStats = {
        totalAlerts: activeAlerts.length,
        responded: 0,
        pending: activeAlerts.length,
        activeUnits: 12
    };

    // Auto-center map when a new alert comes in
    useEffect(() => {
        if (activeAlerts.length > 0) {
            const latest = activeAlerts[0];
            if (latest.location && latest.location.lat && latest.location.lng) {
                // Convert to numbers to be safe
                const lat = parseFloat(latest.location.lat);
                const lng = parseFloat(latest.location.lng);
                if (lat !== 0 && lng !== 0) {
                    setMapCenter([lat, lng]);
                }
            }
        }
    }, [activeAlerts]);

    return (
        <div className="min-h-screen bg-slate-900 flex text-slate-100 font-sans">
            {/* Sidebar */}
            <div className="w-64 border-r border-slate-800 bg-slate-950 flex flex-col">
                <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                    <div className="bg-blue-600 p-2 rounded-lg">
                        <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="font-black text-xl tracking-tight text-white">POLICE ALERT</h1>
                        <p className="text-xs text-blue-400 font-medium">COMMAND CENTER</p>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Button
                        variant={activeTab === 'dashboard' ? 'secondary' : 'ghost'}
                        className={`w-full justify-start ${activeTab === 'dashboard' ? 'bg-blue-900/30 text-blue-400' : 'text-slate-400'}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <Radio className="w-4 h-4 mr-3" />
                        Live Monitoring
                        {activeAlerts.length > 0 && (
                            <span className="ml-auto bg-red-600 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
                                {activeAlerts.length}
                            </span>
                        )}
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white">
                        <Users className="w-4 h-4 mr-3" />
                        Officers
                    </Button>
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <div className="bg-slate-900 rounded-xl p-4 mb-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs font-medium text-slate-400">System Status</span>
                        </div>
                        <p className="text-sm font-bold text-green-400">Operational</p>
                    </div>
                    <Button onClick={onLogout} variant="destructive" className="w-full justify-start">
                        <LogOut className="w-4 h-4 mr-3" />
                        Sign Out
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 border-b border-slate-800 bg-slate-950/50 flex items-center justify-between px-8">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <Input
                                placeholder="Search case ID, location..."
                                className="w-96 bg-slate-900 border-slate-800 pl-10 text-slate-200 focus:border-blue-500"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-white">
                            <Bell className="w-5 h-5" />
                            {activeAlerts.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>}
                        </Button>
                        <div className="flex items-center gap-3 border-l border-slate-800 pl-4">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-white">{userData.stationName || 'Central Station'}</p>
                                <p className="text-xs text-slate-400">ID: {userData.stationId}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-blue-900/50 flex items-center justify-center border border-blue-500/30">
                                <Shield className="w-5 h-5 text-blue-400" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="flex-1 overflow-auto p-8">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Active SOS Widget */}
                        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden group hover:border-red-500/50 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all"><AlertTriangle className="w-16 h-16 text-red-500" /></div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Active Emergencies</p>
                            <h3 className="text-4xl font-black text-white">{emergencyStats.totalAlerts}</h3>
                            <div className="mt-4 flex items-center gap-2 text-xs text-red-400 bg-red-950/30 px-2 py-1 rounded w-fit border border-red-900/50">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                Live Critical
                            </div>
                        </div>

                        {/* Active Units Widget */}
                        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden group hover:border-blue-500/50 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all"><Shield className="w-16 h-16 text-blue-500" /></div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Patrol Units</p>
                            <h3 className="text-4xl font-black text-white">14<span className="text-lg text-slate-500 ml-2">/ 20</span></h3>
                            <div className="mt-4 flex items-center gap-2 text-xs text-blue-400 bg-blue-950/30 px-2 py-1 rounded w-fit border border-blue-900/50">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                Deployed in Sector
                            </div>
                        </div>

                        {/* Response Time Widget */}
                        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden group hover:border-emerald-500/50 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all"><Radio className="w-16 h-16 text-emerald-500" /></div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Avg Response</p>
                            <h3 className="text-4xl font-black text-white">04<span className="text-lg text-slate-500 ml-1">min</span></h3>
                            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/30 px-2 py-1 rounded w-fit border border-emerald-900/50">
                                <ChevronRight className="w-3 h-3" />
                                -12% vs last week
                            </div>
                        </div>

                        {/* Pending Widget */}
                        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden group hover:border-orange-500/50 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all"><Filter className="w-16 h-16 text-orange-500" /></div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Pending Review</p>
                            <h3 className="text-4xl font-black text-white">03</h3>
                            <div className="mt-4 flex items-center gap-2 text-xs text-orange-400 bg-orange-950/30 px-2 py-1 rounded w-fit border border-orange-900/50">
                                Action Required
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
                        {/* Interactive Map */}
                        <div className="col-span-1 lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
                                <h3 className="font-bold text-white flex items-center gap-2">
                                    <MapIcon className="w-4 h-4 text-blue-400" /> Live Surveillance Map
                                </h3>
                                <div className="flex gap-2">
                                    <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Satellite</span>
                                    <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-400">Terrain</span>
                                </div>
                            </div>
                            <div className="flex-1 relative bg-slate-800">
                                <Suspense fallback={<div className="flex items-center justify-center h-full text-slate-500">Loading Map...</div>}>
                                    <GoogleMapFrame
                                        center={mapCenter}
                                        zoom={14}
                                        showUserLocation={false}
                                        markers={activeAlerts.map(a => ({ lat: a.location.lat, lng: a.location.lng }))}
                                        className="w-full h-full"
                                    />
                                </Suspense>
                                {/* Overlay active alert count on map */}
                                <div className="absolute top-4 right-4 bg-slate-900/90 border border-red-500/50 p-2 rounded shadow-lg backdrop-blur-sm">
                                    <p className="text-xs text-red-400 font-bold">{activeAlerts.length} Targets Active</p>
                                </div>
                            </div>
                        </div>

                        {/* Incoming Alerts Feed */}
                        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                            <div className="p-4 border-b border-slate-800 bg-slate-950/50">
                                <h3 className="font-bold text-white flex items-center gap-2">
                                    <Radio className="w-4 h-4 text-red-500 animate-pulse" /> Incoming Alerts
                                </h3>
                            </div>
                            <div className="flex-1 overflow-auto p-4 space-y-3">
                                {activeAlerts.length === 0 ? (
                                    <div className="text-center text-slate-500 py-10">
                                        <Shield className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                        <p>No active emergencies</p>
                                        <p className="text-xs">System monitoring...</p>
                                    </div>
                                ) : (
                                    activeAlerts.map((alert) => (
                                        <div key={alert._id} className="bg-slate-950 border border-red-900/30 p-4 rounded-lg hover:border-red-500/50 transition-all cursor-pointer group">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                                                    {alert.type}
                                                </span>
                                                <span className="text-xs text-slate-400 font-mono">
                                                    {new Date(alert.createdAt).toLocaleTimeString()}
                                                </span>
                                            </div>
                                            <h4 className="font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                                                {alert.userName}
                                            </h4>
                                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                                                <MapIcon className="w-3 h-3" />
                                                {alert.location.address || 'Unknown Location'}
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    className="h-7 text-xs bg-blue-600 hover:bg-blue-500 flex-1 shadow-lg shadow-blue-900/20"
                                                    onClick={(e) => { e.stopPropagation(); handleTrack(alert); }}
                                                >
                                                    Track
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-7 text-xs border-slate-700 hover:bg-slate-800 text-slate-300"
                                                    onClick={(e) => { e.stopPropagation(); setSelectedAlert(alert); }}
                                                >
                                                    Details
                                                </Button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </main>

                {/* Details Modal */}
                {selectedAlert && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
                        <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
                            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950">
                                <div>
                                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                        <AlertTriangle className="w-5 h-5 text-red-500" />
                                        Emergency Case #{selectedAlert._id.slice(-6).toUpperCase()}
                                    </h2>
                                    <p className="text-sm text-slate-400">Incoming Voice SOS Signal</p>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setSelectedAlert(null)}>
                                    <LogOut className="w-5 h-5 rotate-45" />
                                </Button>
                            </div>
                            <div className="p-8 space-y-6 overflow-auto">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Civilian Profile</h3>
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                                                    <Users className="w-5 h-5 text-slate-400" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white text-lg">{selectedAlert.userName}</p>
                                                    <p className="text-sm text-slate-400">Civilian</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-300">
                                                <Phone className="w-4 h-4 text-blue-400" />
                                                {selectedAlert.userPhone}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Live Status</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-slate-400">Time Reported:</span>
                                                <span className="text-white font-mono">{new Date(selectedAlert.createdAt).toLocaleTimeString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-400">Type:</span>
                                                <span className="text-red-400 font-bold">{selectedAlert.type}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-400">Location:</span>
                                                <span className="text-blue-400 truncate w-32 text-right">{selectedAlert.location.address}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 flex gap-4 items-start">
                                    <Shield className="w-8 h-8 text-red-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-red-400 mb-1">Recommended Action</h4>
                                        <p className="text-sm text-red-200/80">
                                            High priority alert. Dispatch nearest patrol unit immediately. Verify safety via Voice SOS channel if available.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <Button className="bg-red-600 hover:bg-red-700 py-6 text-lg font-bold">
                                        DISPATCH UNIT
                                    </Button>
                                    <Button variant="outline" className="border-slate-600 hover:bg-slate-800 py-6 text-lg" onClick={() => setSelectedAlert(null)}>
                                        Mark Resolved
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
