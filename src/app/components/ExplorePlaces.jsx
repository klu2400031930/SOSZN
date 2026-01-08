import { ArrowLeft, MapPin, Star, Clock, Shield, Building2, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Sidebar from './Sidebar';
export default function ExplorePlaces({ onPlaceSelect, onBack, onNavigate, onLogout }) {
    const places = [
        {
            id: '1',
            name: 'Marina Bay Sands',
            description: 'Iconic integrated resort featuring a luxury hotel, casino, shopping mall, museum, theaters, restaurants, and the world\'s largest rooftop infinity pool.',
            distance: '1.2 km',
            image: 'https://images.unsplash.com/photo-1533281808624-e9b07b4294ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpbmElMjBiYXklMjBzaW5nYXBvcmV8ZW58MXx8fHwxNzY3Nzk3NzQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
            safetyRating: 5,
            openingHours: '24 hours',
            nearbyPolice: '0.5 km - Marina Bay Police Post',
            nearbyHospital: '1.8 km - Raffles Hospital',
        },
        {
            id: '2',
            name: 'Gateway of India',
            description: 'An arch-monument built in the early 20th century in Mumbai. It was erected to commemorate the landing of King-Emperor George V and Queen-Empress Mary.',
            distance: '2.5 km',
            image: 'https://images.unsplash.com/photo-1598434192043-71111c1b3f41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXRld2F5JTIwb2YlMjBpbmRpYSUyMG11bWJhaXxlbnwxfHx8fDE3Njc4MDc0NjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
            safetyRating: 4,
            openingHours: '6:00 AM - 10:00 PM',
            nearbyPolice: '0.3 km - Colaba Police Station',
            nearbyHospital: '2.1 km - Apollo Hospital',
        },
        {
            id: '3',
            name: 'Central Market',
            description: 'Historic market area featuring local crafts, souvenirs, traditional foods, and cultural experiences in the heart of the city.',
            distance: '0.8 km',
            image: 'https://images.unsplash.com/photo-1549549050-2796aaddb390?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZW50cmFsJTIwbWFya2V0JTIwYXNpYXxlbnwxfHx8fDE3Njc4MDg5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
            safetyRating: 4,
            openingHours: '8:00 AM - 8:00 PM',
            nearbyPolice: '0.6 km - City Center Police',
            nearbyHospital: '1.2 km - City General Hospital',
        },
        {
            id: '4',
            name: 'Eiffel Tower',
            description: 'Iconic iron lattice tower on the Champ de Mars, one of the most recognizable structures in the world and symbol of Paris.',
            distance: '3.7 km',
            image: 'https://images.unsplash.com/photo-1570097703229-b195d6dd291f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlaWZmZWwlMjB0b3dlciUyMHBhcmlzfGVufDF8fHx8MTc2NzcxODYxMXww&ixlib=rb-4.1.0&q=80&w=1080',
            safetyRating: 5,
            openingHours: '9:00 AM - 12:45 AM',
            nearbyPolice: '0.4 km - 7th Arrondissement Police',
            nearbyHospital: '2.3 km - Hôpital Européen Georges-Pompidou',
        },
        {
            id: '5',
            name: 'Times Square',
            description: 'Major commercial intersection, tourist destination, and entertainment center known for its bright lights, Broadway theaters, and New Year\'s Eve celebrations.',
            distance: '1.5 km',
            image: 'https://images.unsplash.com/photo-1695147383484-621b933811d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aW1lcyUyMHNxdWFyZSUyMG5ldyUyMHlvcmt8ZW58MXx8fHwxNzY3ODA4OTI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
            safetyRating: 4,
            openingHours: '24 hours',
            nearbyPolice: '0.2 km - NYPD Midtown South',
            nearbyHospital: '0.9 km - Mount Sinai West',
        },
        {
            id: '6',
            name: 'Tokyo Tower',
            description: 'Communications and observation tower inspired by the Eiffel Tower, offering panoramic views of Tokyo and surrounding areas.',
            distance: '4.2 km',
            image: 'https://images.unsplash.com/photo-1748250696821-ef55891cf1b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b2t5byUyMHRvd2VyJTIwamFwYW58ZW58MXx8fHwxNzY3NzUxMjM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
            safetyRating: 5,
            openingHours: '9:00 AM - 10:30 PM',
            nearbyPolice: '0.7 km - Minato Police Station',
            nearbyHospital: '1.5 km - Tokyo Tower Hospital',
        },
    ];
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 flex">
      <Sidebar currentScreen="explorePlaces" onNavigate={onNavigate} onLogout={onLogout}/>

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm sticky top-0 z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Button onClick={onBack} variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5"/>
              </Button>
              <div>
                <h1 className="text-3xl font-black text-gray-900">Explore Places</h1>
                <p className="text-gray-600">Discover safe and interesting locations nearby</p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"/>
            <Input placeholder="Search for places, attractions, restaurants..." className="pl-12 py-6 text-lg"/>
          </div>
        </div>

        {/* Places Grid */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {places.map((place) => (<div key={place.id} onClick={() => onPlaceSelect(place)} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group overflow-hidden hover:scale-105 duration-300">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                  
                  {/* Safety Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500"/>
                    <span className="text-sm font-bold text-gray-900">{place.safetyRating}.0</span>
                  </div>

                  {/* Distance Badge */}
                  <div className="absolute bottom-4 left-4 bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3"/>
                    {place.distance}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                    {place.name}
                  </h3>
                  
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {place.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4"/>
                    <span>{place.openingHours}</span>
                  </div>

                  {/* Safety Indicators */}
                  <div className="pt-3 border-t space-y-2">
                    <div className="flex items-center gap-2 text-xs text-blue-700">
                      <Shield className="w-3 h-3"/>
                      <span>{place.nearbyPolice}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-red-700">
                      <Building2 className="w-3 h-3"/>
                      <span>{place.nearbyHospital}</span>
                    </div>
                  </div>
                </div>
              </div>))}
          </div>

          {/* Safety Info */}
          <div className="mt-12 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-8 border-2 border-teal-200">
            <div className="flex items-start gap-4">
              <div className="bg-teal-500 p-3 rounded-xl">
                <Shield className="w-6 h-6 text-white"/>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Safety First</h3>
                <p className="text-gray-700 mb-4">
                  All listed places include nearby police and hospital information for your safety. 
                  We recommend visiting popular tourist spots during daylight hours and staying in well-lit areas.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-xl p-4">
                    <p className="font-semibold text-teal-900 mb-1">⭐ Safety Rating</p>
                    <p className="text-sm text-gray-600">Based on crime statistics and tourist feedback</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <p className="font-semibold text-blue-900 mb-1">🚨 Emergency Access</p>
                    <p className="text-sm text-gray-600">Distance to nearest police station</p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <p className="font-semibold text-red-900 mb-1">🏥 Medical Help</p>
                    <p className="text-sm text-gray-600">Distance to nearest hospital</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
