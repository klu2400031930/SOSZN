import { ArrowLeft, MapPin, Star, Clock, Shield, Building2, Navigation, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Sidebar from './Sidebar';
export default function PlaceDetails({ place, onBack, onNavigate, onLogout }) {
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 flex">
      <Sidebar currentScreen="explorePlaces" onNavigate={onNavigate} onLogout={onLogout}/>

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
          <div className="flex items-center gap-4">
            <Button onClick={onBack} variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5"/>
            </Button>
            <div>
              <h1 className="text-3xl font-black text-gray-900">Place Details</h1>
              <p className="text-gray-600">Complete information and safety data</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-w-6xl mx-auto">
          {/* Hero Image */}
          <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl mb-8">
            <ImageWithFallback src={place.image} alt={place.name} className="w-full h-full object-cover"/>
            
            {/* Overlay Info */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-8 text-white w-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400"/>
                    <span className="font-bold">{place.safetyRating}.0 Safety Rating</span>
                  </div>
                  <div className="bg-teal-500 px-4 py-2 rounded-full flex items-center gap-2">
                    <MapPin className="w-4 h-4"/>
                    <span className="font-semibold">{place.distance} away</span>
                  </div>
                </div>
                <h2 className="text-4xl font-black mb-2">{place.name}</h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">About This Place</h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {place.description}
                </p>
              </div>

              {/* Opening Hours */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-teal-100 p-3 rounded-xl">
                    <Clock className="w-6 h-6 text-teal-600"/>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Opening Hours</h3>
                </div>
                <p className="text-xl text-gray-700 font-semibold">{place.openingHours}</p>
              </div>

              {/* Map Preview */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Location Map</h3>
                <div className="h-64 bg-gradient-to-br from-blue-100 to-teal-100 rounded-xl relative overflow-hidden">
                  {/* Map Grid */}
                  <div className="absolute inset-0 opacity-20">
                    <svg width="100%" height="100%">
                      <defs>
                        <pattern id="place-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="gray" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#place-grid)"/>
                    </svg>
                  </div>

                  {/* Location Pin */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-red-600 w-12 h-12 rounded-full shadow-2xl flex items-center justify-center border-4 border-white animate-pulse">
                      <MapPin className="w-6 h-6 text-white"/>
                    </div>
                  </div>
                </div>
                
                <Button className="w-full mt-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-6">
                  <Navigation className="w-5 h-5 mr-2"/>
                  Get Directions
                </Button>
              </div>
            </div>

            {/* Sidebar - Safety Info */}
            <div className="space-y-6">
              {/* Emergency Services */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <Shield className="w-6 h-6 text-blue-600"/>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Nearby Police</h3>
                </div>
                <p className="text-gray-700 mb-4">{place.nearbyPolice}</p>
                <Button variant="outline" className="w-full border-blue-300 text-blue-700 hover:bg-blue-50">
                  <Phone className="w-4 h-4 mr-2"/>
                  Emergency: 911
                </Button>
              </div>

              {/* Hospital */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-red-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-red-100 p-3 rounded-xl">
                    <Building2 className="w-6 h-6 text-red-600"/>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Nearest Hospital</h3>
                </div>
                <p className="text-gray-700 mb-4">{place.nearbyHospital}</p>
                <Button variant="outline" className="w-full border-red-300 text-red-700 hover:bg-red-50">
                  <Phone className="w-4 h-4 mr-2"/>
                  Medical Emergency
                </Button>
              </div>

              {/* Safety Tips */}
              <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-6 border-2 border-teal-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Safety Tips</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2"></div>
                    <span>Keep your SOSZN watch charged and connected</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2"></div>
                    <span>Stay in well-lit and populated areas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2"></div>
                    <span>Keep emergency contacts updated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2"></div>
                    <span>Be aware of your surroundings</span>
                  </li>
                </ul>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <Button onClick={() => onNavigate('liveMap')} className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-6">
                  <MapPin className="w-5 h-5 mr-2"/>
                  View on Live Map
                </Button>
                <Button onClick={onBack} variant="outline" className="w-full py-6">
                  Back to Explore
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
