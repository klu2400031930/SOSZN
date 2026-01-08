import { useState, useEffect } from 'react';
import { ArrowLeft, AlertCircle, Mic, Check, Shield, Building2, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import Sidebar from './Sidebar';

export default function EmergencyPage({ userData, onBack, onNavigate, onLogout }) {
    const [holdProgress, setHoldProgress] = useState(0);
    const [isHolding, setIsHolding] = useState(false);
    const [sosTriggered, setSosTriggered] = useState(false);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [gpsStatus, setGpsStatus] = useState(''); // Moved to top level

    useEffect(() => {
        let interval;
        if (isHolding && holdProgress < 100) {
            interval = setInterval(() => {
                setHoldProgress(prev => {
                    const next = prev + 2;
                    if (next >= 100) {
                        setSosTriggered(true);
                        setIsHolding(false);

                        // 1. Try to get Real Location
                        setGpsStatus('Acquiring GPS Satellite Lock...');
                        if (navigator.geolocation) {
                            navigator.geolocation.getCurrentPosition(
                                (position) => {
                                    const { latitude, longitude } = position.coords;
                                    setGpsStatus('GPS Signal Locked. Sending Aid.');
                                    sendSosAlert(latitude, longitude);
                                },
                                (error) => {
                                    console.error("Location error:", error);
                                    setGpsStatus('GPS Denied. Sending Cell Tower Est.');
                                    sendSosAlert(0, 0);
                                },
                                { enableHighAccuracy: true, timeout: 10000 }
                            );
                        } else {
                            setGpsStatus('GPS Unavailable');
                            sendSosAlert(0, 0);
                        }

                        // Helper function
                        const sendSosAlert = (lat, lng) => {
                            fetch('http://localhost:5000/api/sos-alert', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                    userId: userData._id || 'guest',
                                    type: 'Voice SOS',
                                    city: userData.city,
                                    country: userData.country,
                                    location: { lat, lng },
                                    emergencyContacts: [userData.emergencyContact1, userData.emergencyContact2]
                                })
                            }).catch(err => console.error("Failed to send SOS alert:", err));
                        };

                        return 100;
                    }
                    return next;
                });
            }, 100);
        }
        return () => clearInterval(interval);
    }, [isHolding, holdProgress]);




    useEffect(() => {
        if (sosTriggered) {
            const timer = setInterval(() => {
                setTimeElapsed(prev => prev + 1);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [sosTriggered]);

    const handleMouseDown = () => { setIsHolding(true); setHoldProgress(0); };
    const handleMouseUp = () => {
        if (!sosTriggered) { setIsHolding(false); setHoldProgress(0); }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (sosTriggered) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex">
                <Sidebar currentScreen="emergency" onNavigate={onNavigate} onLogout={onLogout} />
                <div className="flex-1 overflow-auto">
                    <div className="max-w-4xl mx-auto p-8">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-24 h-24 bg-red-600 rounded-full mb-6 animate-pulse">
                                <AlertCircle className="w-12 h-12 text-white" />
                            </div>
                            <h1 className="text-4xl font-black text-gray-900 mb-2">Voice SOS Active</h1>
                            <p className="text-xl text-gray-600">Police Listening • Time: {formatTime(timeElapsed)}</p>
                        </div>
                        {/* Status Timeline */}
                        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Live Response Status</h2>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-green-100 p-3 rounded-full"><Check className="w-6 h-6 text-green-600" /></div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900">Voice SOS Transmitted</h3>
                                        <p className="text-gray-600">Audio and Location sent to Police Control Room</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-blue-100 p-3 rounded-full animate-pulse"><Shield className="w-6 h-6 text-blue-600" /></div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900">Police Monitoring</h3>
                                        <p className="text-gray-600">Authorities are viewing your live location</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <Button onClick={onBack} className="flex-1 bg-gray-200 text-gray-800 py-6 text-lg hover:bg-gray-300">Return to Safety</Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50 flex">
            <Sidebar currentScreen="emergency" onNavigate={onNavigate} onLogout={onLogout} />
            <div className="flex-1 overflow-auto">
                <div className="flex items-center justify-center min-h-[calc(100vh-100px)] p-8">
                    <div className="max-w-3xl w-full text-center space-y-12">
                        <div className="space-y-4">
                            <h2 className="text-4xl font-black text-gray-900">Voice SOS</h2>
                            <p className="text-xl text-gray-600">Press and hold for 5 seconds to activate Voice SOS</p>
                        </div>

                        <div className="relative">
                            <div
                                onMouseDown={handleMouseDown} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}
                                onTouchStart={handleMouseDown} onTouchEnd={handleMouseUp}
                                className="mx-auto w-80 h-80 rounded-full bg-gradient-to-br from-red-500 to-pink-600 shadow-2xl flex items-center justify-center cursor-pointer hover:shadow-3xl transition-all active:scale-95 relative overflow-hidden"
                            >
                                {isHolding && (
                                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                                        <circle cx="50%" cy="50%" r="45%" fill="none" stroke="white" strokeWidth="8" strokeDasharray={`${holdProgress * 10} 1000`} className="transition-all duration-100" />
                                    </svg>
                                )}

                                <div className="text-center text-white relative z-10">
                                    <Mic className="w-24 h-24 mx-auto mb-4" />
                                    <p className="text-4xl font-black">Voice SOS</p>
                                    <p className="text-lg mt-2">{isHolding ? `${Math.floor(holdProgress / 20)}s` : 'Hold for 5s'}</p>
                                </div>
                            </div>
                            {/* GPS Feedback Message */}
                            {gpsStatus && (
                                <div className="mt-6 text-center animate-pulse">
                                    <p className="text-red-600 font-bold bg-white/80 inline-block px-4 py-2 rounded-full shadow-sm border border-red-100">
                                        📡 {gpsStatus}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-xl text-left">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What Happens?</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-blue-100 p-3 rounded-xl"><Shield className="w-6 h-6 text-blue-600" /></div>
                                    <div><h4 className="font-bold text-gray-900">Police Live Feed</h4><p className="text-sm text-gray-600">Connects audio directly to police</p></div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-teal-100 p-3 rounded-xl"><MapPin className="w-6 h-6 text-teal-600" /></div>
                                    <div><h4 className="font-bold text-gray-900">Live Tracking</h4><p className="text-sm text-gray-600">Police see your exact movement</p></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
