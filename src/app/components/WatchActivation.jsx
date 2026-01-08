import { useState } from 'react';
import { ArrowLeft, Watch, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
export default function WatchActivation({ onActivated, onBack }) {
    const [watchCode, setWatchCode] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const handleActivate = () => {
        if (!watchCode || !phoneNumber) {
            setVerificationStatus('error');
            setErrorMessage('Please fill in all fields');
            return;
        }
        setIsVerifying(true);
        setVerificationStatus('idle');
        // Simulate verification
        setTimeout(() => {
            setIsVerifying(false);
            // For demo purposes, accept any 6-digit code
            if (watchCode.length === 6 && phoneNumber.length >= 10) {
                setVerificationStatus('success');
                setTimeout(() => {
                    onActivated();
                }, 1500);
            }
            else {
                setVerificationStatus('error');
                setErrorMessage('Invalid watch code or phone number. Please try again.');
            }
        }, 2000);
    };
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 px-8 py-12">
      <div className="max-w-2xl mx-auto">
        <Button onClick={onBack} variant="ghost" className="mb-8">
          <ArrowLeft className="w-4 h-4 mr-2"/>
          Back
        </Button>

        <div className="bg-white rounded-3xl shadow-2xl p-12">
          {/* Header */}
          <div className="text-center mb-12 space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl shadow-xl">
              <Watch className="w-12 h-12 text-white"/>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-gray-900">
                Activate Your Watch
              </h1>
              <p className="text-lg text-gray-600">
                Enter your watch code and registered phone number to activate
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="watchCode" className="text-lg font-semibold">
                Watch Code
              </Label>
              <Input id="watchCode" type="text" placeholder="Enter 6-digit code from SMS" value={watchCode} onChange={(e) => {
            setWatchCode(e.target.value);
            setVerificationStatus('idle');
        }} maxLength={6} className="text-lg py-6" disabled={isVerifying || verificationStatus === 'success'}/>
              <p className="text-sm text-gray-500">
                The code was sent to your registered phone number via SMS
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-lg font-semibold">
                Registered Phone Number
              </Label>
              <Input id="phoneNumber" type="tel" placeholder="+1 234 567 8900" value={phoneNumber} onChange={(e) => {
            setPhoneNumber(e.target.value);
            setVerificationStatus('idle');
        }} className="text-lg py-6" disabled={isVerifying || verificationStatus === 'success'}/>
              <p className="text-sm text-gray-500">
                Only the registered phone number can activate this watch
              </p>
            </div>

            {/* Status Messages */}
            {verificationStatus === 'success' && (<div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0"/>
                <div>
                  <p className="font-semibold text-green-900">Watch Activated Successfully!</p>
                  <p className="text-sm text-green-700">Redirecting to authentication...</p>
                </div>
              </div>)}

            {verificationStatus === 'error' && (<div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-center gap-3">
                <XCircle className="w-6 h-6 text-red-600 flex-shrink-0"/>
                <div>
                  <p className="font-semibold text-red-900">Activation Failed</p>
                  <p className="text-sm text-red-700">{errorMessage}</p>
                </div>
              </div>)}

            <Button onClick={handleActivate} disabled={isVerifying || verificationStatus === 'success'} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-6 text-lg font-semibold">
              {isVerifying ? 'Verifying...' : verificationStatus === 'success' ? 'Activated!' : 'Activate Watch'}
            </Button>
          </div>

          {/* Info Box */}
          <div className="mt-12 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 space-y-3">
            <h3 className="font-bold text-gray-900">🔐 Security Notice</h3>
            <p className="text-sm text-gray-700">
              Your watch code is unique and can only be activated once. This ensures that only you 
              can use this device for emergency services and location tracking.
            </p>
            <p className="text-sm text-gray-700">
              The phone number verification adds an extra layer of security to protect your safety data.
            </p>
          </div>

          {/* Hint for Demo */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              Demo hint: Enter any 6-digit code and a valid phone number to activate
            </p>
          </div>
        </div>
      </div>
    </div>);
}
