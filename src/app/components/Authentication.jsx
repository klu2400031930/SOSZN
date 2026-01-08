import { useState } from 'react';
import { ArrowLeft, User, MapPin, Heart, Users, Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import PasswordField from './PasswordField';
import Captcha from './Captcha';

export default function Authentication({ onAuthenticated, userRole, onBack }) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    country: '',
    city: '',
    emergencyContact1: '',
    emergencyContact2: '',
    bloodGroup: '',
    medicalNotes: '',
    password: '',
    confirmPassword: '',
    employeeId: '',
  });
  const validatePassword = (pass) => {
    // Min 8 chars, at least one uppercase letter, one number and one symbol
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return regex.test(pass);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validation Logic
    if (isSignUp) {
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        setIsLoading(false);
        return;
      }
      if (!validatePassword(formData.password)) {
        setError("Password must be 8+ chars and include 1 Uppercase, 1 Number, 1 Symbol");
        setIsLoading(false);
        return;
      }
    }

    // Captcha Validation
    if (!isCaptchaVerified) {
      setError("Please complete the Security Check (CAPTCHA)");
      setIsLoading(false);
      return;
    }

    // Phone Validation (Basic)
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError("Please enter a valid Phone Number");
      setIsLoading(false);
      return;
    }

    // API Call
    try {
      const endpoint = isSignUp ? 'http://localhost:5000/api/auth/register' : 'http://localhost:5000/api/auth/login';

      // Prepare payload
      const payload = { ...formData };
      if (userRole) payload.role = userRole;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Success
      console.log('Auth Success:', data);
      onAuthenticated(data);

    } catch (error) {
      console.error('Auth Error:', error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  return (<div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-teal-50 px-8 py-12">
    <div className="max-w-5xl mx-auto">
      <Button onClick={onBack} variant="ghost" className="mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Side - Illustration */}
          <div className="bg-gradient-to-br from-teal-500 via-cyan-500 to-emerald-500 p-12 flex flex-col justify-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
              <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-black">Welcome to SOSZN</h2>
                <p className="text-xl text-white/90">
                  Your safety journey begins here
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Personal Profile</p>
                    <p className="text-sm text-white/80">Your information stays secure</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Location Tracking</p>
                    <p className="text-sm text-white/80">Real-time safety monitoring</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Emergency Contacts</p>
                    <p className="text-sm text-white/80">Instant alerts to loved ones</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-sm">
                <p className="text-white/90">
                  This information is shared with police & hospitals <strong>ONLY during emergencies</strong> to ensure you receive the right help quickly.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-12">
            {/* Tab Switcher */}
            <div className="flex gap-4 mb-8 bg-gray-100 rounded-xl p-1">
              <button onClick={() => setIsSignUp(false)} className={`flex-1 py-3 rounded-lg font-semibold transition-all ${!isSignUp
                ? 'bg-white shadow-md text-teal-600'
                : 'text-gray-600 hover:text-gray-900'}`}>
                Sign In
              </button>
              <button onClick={() => setIsSignUp(true)} className={`flex-1 py-3 rounded-lg font-semibold transition-all ${isSignUp
                ? 'bg-white shadow-md text-teal-600'
                : 'text-gray-600 hover:text-gray-900'}`}>
                Sign Up
              </button>
            </div>

            {isSignUp ? (<form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md mb-4">
                  {error}
                </div>
              )}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">Create Account</h3>
                <p className="text-gray-600">Join SOSZN for complete safety coverage</p>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">

                {/* Official Role Fields */}
                {['police', 'hospital'].includes(userRole) && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="employeeId">Employee ID *</Label>
                      <Input id="employeeId" value={formData.employeeId} onChange={(e) => updateField('employeeId', e.target.value)} placeholder={userRole === 'police' ? "POL-XXXX" : "HOS-XXXX"} required />
                    </div>
                    <div className="space-y-2">
                      <Label>Department Type</Label>
                      <div className="p-3 bg-gray-100 rounded-md font-medium capitalize flex items-center gap-2">
                        {userRole === 'police' ? '🚓 Police Department' : '🏥 Hospital Authority'}
                      </div>
                    </div>
                  </>
                )}

                {/* Basic Info - Common */}
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" value={formData.name} onChange={(e) => updateField('name', e.target.value)} placeholder="John Doe" required />
                </div>

                {!['police', 'hospital'].includes(userRole) && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="age">Age *</Label>
                        <Input id="age" type="number" value={formData.age} onChange={(e) => updateField('age', e.target.value)} placeholder="25" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
                        <Select value={formData.gender} onValueChange={(value) => updateField('gender', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder="+1 234 567 8900" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} placeholder="john@example.com" required />
                    </div>

                    {/* Location */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="country">Country *</Label>
                        <Input id="country" value={formData.country} onChange={(e) => updateField('country', e.target.value)} placeholder="United States" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="city">Current City *</Label>
                        <Input id="city" value={formData.city} onChange={(e) => updateField('city', e.target.value)} placeholder="New York" required />
                      </div>
                    </div>

                    {/* Emergency Contacts */}
                    <div className="pt-4 border-t">
                      <div className="flex items-center gap-2 mb-3">
                        <Users className="w-5 h-5 text-teal-600" />
                        <Label className="text-lg font-semibold">Emergency Contacts</Label>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="contact1">Emergency Contact 1 *</Label>
                          <Input id="contact1" type="tel" value={formData.emergencyContact1} onChange={(e) => updateField('emergencyContact1', e.target.value)} placeholder="+1 234 567 8901" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="contact2">Emergency Contact 2 (Optional)</Label>
                          <Input id="contact2" type="tel" value={formData.emergencyContact2} onChange={(e) => updateField('emergencyContact2', e.target.value)} placeholder="+1 234 567 8902" />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Password Fields - ALL Roles */}
                <div className="space-y-2">
                  <PasswordField
                    id="reg-password"
                    label="Password"
                    value={formData.password}
                    onChange={(val) => updateField('password', val)}
                    placeholder="Enter a secure password"
                    showStrength={true}
                    helperText="Password must be at least 8 characters long and include one uppercase letter, one number, and one symbol."
                    error={error && error.includes("Password must be 8+") ? error : null}
                  />
                </div>

                <div className="space-y-2">
                  <PasswordField
                    id="reg-confirm"
                    label="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={(val) => updateField('confirmPassword', val)}
                    placeholder="Re-enter your password"
                    helperText="Passwords must match exactly."
                    error={error === "Passwords do not match" ? "Passwords do not match. Please try again." : null}
                  />
                </div>

              </div>

              <div className="mt-4">
                <Captcha onVerify={setIsCaptchaVerified} />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-6 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Processing...' : 'Create Account & Continue'}
              </Button>
            </form>) : (<div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">Welcome Back</h3>
                <p className="text-gray-600">Sign in to access your safety dashboard</p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {['police', 'hospital'].includes(userRole) ? (
                  <div className="space-y-2">
                    <Label htmlFor="signin-employeeId">Employee ID</Label>
                    <Input id="signin-employeeId" value={formData.employeeId} onChange={(e) => updateField('employeeId', e.target.value)} placeholder="Enter ID" required />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">Email Address</Label>
                    <Input id="signin-email" type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} placeholder="john@example.com" required />
                  </div>
                )}

                <div className="space-y-2">
                  <PasswordField
                    id="signin-password"
                    label="Password"
                    value={formData.password}
                    onChange={(val) => updateField('password', val)}
                    placeholder="Enter your password"
                  />
                </div>

                <div className="mt-4">
                  <Captcha onVerify={setIsCaptchaVerified} />
                </div>

                <Button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-6 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{' '}
                <button onClick={() => setIsSignUp(true)} className="text-teal-600 font-semibold hover:underline">
                  Sign up now
                </button>
              </p>
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </div>);
}
