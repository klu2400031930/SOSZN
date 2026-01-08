import { Watch, ShoppingBag, ArrowLeft, Check } from 'lucide-react';
import { Button } from './ui/button';
export default function DeviceSelection({ onSelect, onBack }) {
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-50 px-8 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <Button onClick={onBack} variant="ghost" className="mb-8 hover:bg-white/50">
          <ArrowLeft className="w-4 h-4 mr-2"/>
          Back
        </Button>

        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl shadow-xl mb-4">
            <Watch className="w-10 h-10 text-white"/>
          </div>
          
          <h1 className="text-4xl font-black text-gray-900">
            Welcome to SOSZN
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            SOSZN requires a verified device for emergency authentication and safety tracking.
          </p>
        </div>

        {/* Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Already Have Watch */}
          <div onClick={() => onSelect(true)} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-105 border-2 border-teal-200 hover:border-teal-400">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-teal-100 rounded-2xl group-hover:bg-teal-200 transition-colors">
                <Watch className="w-12 h-12 text-teal-600"/>
              </div>
              
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-gray-900">
                  I Already Have SOSZN Watch
                </h2>
                <p className="text-gray-600">
                  Activate your existing SOSZN watch and connect it to your account.
                </p>
              </div>

              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0"/>
                  <span>Instant activation with watch code</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0"/>
                  <span>Link to registered phone number</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0"/>
                  <span>Ready in under 2 minutes</span>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:opacity-90 py-6 text-lg font-semibold">
                Activate Watch
              </Button>
            </div>
          </div>

          {/* Order Watch */}
          <div onClick={() => onSelect(false)} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-105 border-2 border-purple-200 hover:border-purple-400">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-purple-100 rounded-2xl group-hover:bg-purple-200 transition-colors">
                <ShoppingBag className="w-12 h-12 text-purple-600"/>
              </div>
              
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-gray-900">
                  Order SOSZN Watch
                </h2>
                <p className="text-gray-600">
                  Get your new SOSZN watch delivered to your hotel, home, or airport.
                </p>
              </div>

              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-purple-600 flex-shrink-0"/>
                  <span>Multiple color options available</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-purple-600 flex-shrink-0"/>
                  <span>Flexible delivery locations</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-purple-600 flex-shrink-0"/>
                  <span>SMS confirmation with watch code</span>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 py-6 text-lg font-semibold">
                Order Now
              </Button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Why SOSZN Watch is Required
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="font-semibold text-gray-800 mb-2">
                🔒 Secure Authentication
              </div>
              <p className="text-sm text-gray-600">
                Each watch has a unique code that verifies your identity during emergencies.
              </p>
            </div>
            <div>
              <div className="font-semibold text-gray-800 mb-2">
                📍 Precise Location
              </div>
              <p className="text-sm text-gray-600">
                GPS tracking updates every second, ensuring help reaches you exactly where you are.
              </p>
            </div>
            <div>
              <div className="font-semibold text-gray-800 mb-2">
                🆘 Offline SOS
              </div>
              <p className="text-sm text-gray-600">
                Even without internet, the watch sends emergency SMS to your contacts and authorities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
