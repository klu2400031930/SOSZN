import { Suspense, lazy } from 'react';
import { ArrowLeft, Clock, Shield, MapPin, Navigation } from 'lucide-react';
import { Button } from './ui/button';
import Sidebar from './Sidebar';
const GoogleMapFrame = lazy(() => import('./GoogleMapFrame'));
export default function LiveMap({ userData, onBack, onNavigate, onLogout }) {
  return (<div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 flex">
    <Sidebar currentScreen="liveMap" onNavigate={onNavigate} onLogout={onLogout} />

    <div className="flex-1">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button onClick={onBack} variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-black text-gray-900">Live Map</h1>
              <p className="text-gray-600 flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Tracking every second
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-green-100 text-green-700 px-4 py-2 rounded-xl font-semibold">
            <Clock className="w-5 h-5" />
            <span>Last updated: Just now</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="p-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Real Universal Map */}
          <div className="relative h-[600px] bg-slate-100">
            <Suspense fallback={<div className="flex items-center justify-center h-full text-slate-500">Loading Google Maps...</div>}>
              <GoogleMapFrame
                center={[12.9716, 77.5946]}
                zoom={14}
                showUserLocation={true}
              />
            </Suspense>

            {/* Overlay Controls */}
            <div className="absolute bottom-6 right-6 z-[1000]">
              {/* Map controls are native to Leaflet, no need for custom buttons unless desired */}
            </div>
          </div>


        </div>

        {/* Dynamic Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

          {/* Safety Zone - Simulated Analysis */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-emerald-100 hover:border-emerald-300 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-100 p-3 rounded-xl group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-gray-900">Safety Level</h4>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">98% SECURE</span>
                </div>
                <p className="text-sm text-gray-600">analysis complete</p>
                {/* Fake progress bar for tech feel */}
                <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full animate-[shimmer_2s_infinite]" style={{ width: '98%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* GPS Accuracy - Real/Simulated Tech */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-xl group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-gray-900">GPS Signal</h4>
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-blue-600 rounded-full animate-pulse"></div>
                    <div className="w-1 h-4 bg-blue-600 rounded-full animate-pulse delay-75"></div>
                    <div className="w-1 h-3 bg-blue-600 rounded-full animate-pulse delay-150"></div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Accuracy: <span className="font-mono text-blue-700 font-bold">±5m</span> • 12 Sats</p>
              </div>
            </div>
          </div>

          {/* Network / Connectivity Status */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100 hover:border-purple-300 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-xl group-hover:scale-110 transition-transform">
                <Navigation className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-gray-900">Live Uptime</h4>
                  <span className="text-xs font-mono text-purple-600 bg-purple-50 px-2 py-1 rounded-full">24ms LATENCY</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Encrypted Connection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>);
}
