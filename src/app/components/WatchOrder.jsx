import { useState } from 'react';
import { ArrowLeft, Check, CreditCard, Smartphone, Building, Watch as WatchIcon, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import paymentQr from '../../assets/payment-qr.jpg';
export default function WatchOrder({ onComplete, onBack }) {
  const [step, setStep] = useState('selection');
  const [selectedColor, setSelectedColor] = useState('black');
  const [selectedDelivery, setSelectedDelivery] = useState('hotel');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const watchColors = [
    { id: 'black', name: 'Midnight Black', hex: '#1a1a1a' },
    { id: 'blue', name: 'Ocean Blue', hex: '#1e40af' },
    { id: 'green', name: 'Forest Green', hex: '#065f46' },
  ];
  const deliveryOptions = [
    { id: 'hotel', label: 'Hotel Delivery', icon: Building },
    { id: 'airport', label: 'Airport Pickup', icon: Smartphone },
    { id: 'home', label: 'Home Delivery', icon: WatchIcon },
  ];
  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep('success');
    }, 2000);
  };
  if (step === 'success') {
    return (<div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center px-8">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center space-y-8">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full">
          <Check className="w-12 h-12 text-green-600" />
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-black text-gray-900">
            Order Successful!
          </h1>
          <p className="text-xl text-gray-600">
            Your SOSZN watch has been ordered successfully.
          </p>
        </div>

        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 space-y-3">
          <p className="text-gray-700">
            <strong>Watch Code</strong> has been sent to your registered phone number via SMS.
          </p>
          <p className="text-sm text-gray-600">
            You'll need this code to activate your watch once it arrives.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b">
            <span className="text-gray-600">Watch Color</span>
            <span className="font-semibold text-gray-900">
              {watchColors.find(c => c.id === selectedColor)?.name}
            </span>
          </div>
          <div className="flex items-center justify-between py-3 border-b">
            <span className="text-gray-600">Delivery Method</span>
            <span className="font-semibold text-gray-900 capitalize">{selectedDelivery}</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-gray-600">Estimated Delivery</span>
            <span className="font-semibold text-gray-900">2-3 business days</span>
          </div>
        </div>

        <Button onClick={onComplete} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-6 text-lg font-semibold">
          Continue to Activation
        </Button>
      </div>
    </div>);
  }
  if (step === 'payment') {
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <Button onClick={() => setStep('details')} variant="ghost" className="mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black text-gray-900">Complete Payment</h1>
            <p className="text-gray-600">Secure transaction processing</p>
          </div>

          {/* Order Summary */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 space-y-3">
            <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
            <div className="flex justify-between">
              <span className="text-gray-600">SOSZN Watch</span>
              <span className="font-semibold">$299.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery</span>
              <span className="font-semibold">Free</span>
            </div>
            <div className="border-t pt-3 flex justify-between text-lg">
              <span className="font-bold">Total</span>
              <span className="font-bold text-purple-600">$299.00</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold">Payment Method</Label>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-3 border-2 border-purple-200 rounded-xl p-4 cursor-pointer hover:bg-purple-50">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                  <CreditCard className="w-5 h-5 text-purple-600" />
                  <span>Credit / Debit Card</span>
                </Label>
              </div>
              <div className="flex items-center space-x-3 border-2 border-purple-200 rounded-xl p-4 cursor-pointer hover:bg-purple-50">
                <RadioGroupItem value="upi" id="upi" />
                <Label htmlFor="upi" className="flex items-center gap-3 cursor-pointer flex-1">
                  <Smartphone className="w-5 h-5 text-purple-600" />
                  <span>UPI</span>
                </Label>
              </div>
              <div className="flex items-center space-x-3 border-2 border-purple-200 rounded-xl p-4 cursor-pointer hover:bg-purple-50">
                <RadioGroupItem value="netbanking" id="netbanking" />
                <Label htmlFor="netbanking" className="flex items-center gap-3 cursor-pointer flex-1">
                  <Building className="w-5 h-5 text-purple-600" />
                  <span>Net Banking</span>
                </Label>
              </div>
            </RadioGroup>

            {/* UPI QR and Input Section */}
            {paymentMethod === 'upi' && (
              <div className="mt-4 p-6 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center space-y-4 animate-in fade-in slide-in-from-top-4">
                <div className="text-center space-y-1">
                  <p className="font-semibold text-gray-900">Scan QR to Pay</p>
                  <p className="text-xs text-gray-500">Supported by all UPI apps</p>
                </div>

                {/* QR Code Image */}
                <div className="bg-white p-2 rounded-lg shadow-md cursor-zoom-in relative group" onClick={() => setShowQRModal(true)}>
                  <img
                    src={paymentQr}
                    alt="UPI QR Code"
                    className="w-48 h-48 object-contain transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                    <span className="bg-white/90 text-xs px-2 py-1 rounded shadow-sm text-gray-700">Click to expand</span>
                  </div>
                </div>

                {/* Full Screen QR Modal */}
                {showQRModal && (
                  <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setShowQRModal(false)}>
                    <div className="bg-white p-6 rounded-3xl shadow-2xl max-w-sm w-full relative animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-gray-400 hover:text-gray-900" onClick={() => setShowQRModal(false)}>
                        <X className="w-5 h-5" />
                      </Button>
                      <div className="text-center space-y-4">
                        <h3 className="text-xl font-bold text-gray-900">Scan to Pay</h3>
                        <div className="bg-white p-2 border-2 border-purple-100 rounded-xl inline-block">
                          <img src={paymentQr} alt="UPI QR Full" className="w-64 h-64 object-contain" />
                        </div>
                        <p className="text-sm text-gray-500">
                          Scan with any UPI app<br />(Google Pay, PhonePe, Paytm, etc.)
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="w-full max-w-xs space-y-2">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-slate-50 px-2 text-gray-500">Or enter UPI ID manually</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="upi-id" className="text-xs">UPI ID</Label>
                    <Input id="upi-id" placeholder="example@upi" className="bg-white" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Card Details (if card selected) */}
          {paymentMethod === 'card' && (<div className="space-y-4">
            <div className="space-y-2">
              <Label>Card Number</Label>
              <Input placeholder="1234 5678 9012 3456" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Expiry Date</Label>
                <Input placeholder="MM/YY" />
              </div>
              <div className="space-y-2">
                <Label>CVV</Label>
                <Input placeholder="123" type="password" maxLength={3} />
              </div>
            </div>
          </div>)}

          <Button onClick={handlePayment} disabled={processing} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-6 text-lg font-semibold">
            {processing ? 'Processing...' : `Pay $299.00`}
          </Button>

          <p className="text-center text-sm text-gray-500">
            🔒 Your payment is secure and encrypted
          </p>
        </div>
      </div>
    </div>);
  }
  if (step === 'details') {
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <Button onClick={() => setStep('selection')} variant="ghost" className="mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-8">
          <h1 className="text-3xl font-black text-gray-900 text-center">
            Delivery Details
          </h1>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-lg font-semibold">Delivery Location</Label>
              <RadioGroup value={selectedDelivery} onValueChange={setSelectedDelivery}>
                {deliveryOptions.map((option) => {
                  const Icon = option.icon;
                  return (<div key={option.id} className="flex items-center space-x-3 border-2 border-teal-200 rounded-xl p-4 cursor-pointer hover:bg-teal-50">
                    <RadioGroupItem value={option.id} id={option.id} />
                    <Label htmlFor={option.id} className="flex items-center gap-3 cursor-pointer flex-1">
                      <Icon className="w-5 h-5 text-teal-600" />
                      <span>{option.label}</span>
                    </Label>
                  </div>);
                })}
              </RadioGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input placeholder="+1 234 567 8900" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input type="email" placeholder="john@example.com" />
            </div>

            <div className="space-y-2">
              <Label>
                {selectedDelivery === 'hotel' ? 'Hotel Name & Address' :
                  selectedDelivery === 'airport' ? 'Airport & Flight Details' :
                    'Home Address'}
              </Label>
              <Input placeholder="Enter delivery address..." />
            </div>
          </div>

          <Button onClick={() => setStep('payment')} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-6 text-lg font-semibold">
            Proceed to Payment
          </Button>
        </div>
      </div>
    </div>);
  }
  // Selection Step
  return (<div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 px-8 py-12">
    <div className="max-w-5xl mx-auto">
      <Button onClick={onBack} variant="ghost" className="mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-black text-gray-900">
          Order SOSZN Watch
        </h1>
        <p className="text-xl text-gray-600">
          Choose your preferred style and we'll deliver it to you
        </p>
      </div>

      {/* Watch Preview */}
      <div className="bg-white rounded-3xl shadow-2xl p-12 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full shadow-2xl flex items-center justify-center" style={{ backgroundColor: watchColors.find(c => c.id === selectedColor)?.hex }}>
              <WatchIcon className="w-32 h-32 text-white" />
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Select Watch Color
              </h2>
              <div className="space-y-3">
                {watchColors.map((color) => (<div key={color.id} onClick={() => setSelectedColor(color.id)} className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${selectedColor === color.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'}`}>
                  <div className="w-8 h-8 rounded-full border-2 border-white shadow-md" style={{ backgroundColor: color.hex }} />
                  <span className="font-semibold text-gray-900">{color.name}</span>
                  {selectedColor === color.id && (<Check className="w-5 h-5 text-purple-600 ml-auto" />)}
                </div>))}
              </div>
            </div>

            <div className="pt-6 space-y-3 border-t">
              <h3 className="font-bold text-gray-900">Features</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>SOS button (5-second hold activation)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>GPS tracking (updates every second)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Offline emergency SMS capability</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Police & hospital integration</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Heart rate monitoring</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Button onClick={() => setStep('details')} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-6 text-lg font-semibold">
        Continue to Delivery Details
      </Button>
    </div>
  </div>);
}
