import { useState } from 'react';
import { Shield, Lock, Building2, User, Mail, Phone, MapPin, ArrowRight, CheckCircle2, AlertCircle, ChevronLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import PasswordField from './PasswordField';
import Captcha from './Captcha';

export default function OfficialAuthentication({ onAuthenticated, userRole, onBack }) {
    const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
    const [isLoading, setIsLoading] = useState(false);
    const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        stationName: '',
        stationId: '',
        email: '',
        officerInCharge: '',
        phone: '',
        state: '',
        district: '',
        password: '',
        confirmPassword: '',
    });

    const isPolice = userRole === 'police';
    const themeColor = isPolice ? 'blue' : 'emerald';
    const ThemeIcon = isPolice ? Shield : Building2;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);

        const isSignUp = activeTab === 'register';

        // Validation
        if (isSignUp) {
            if (formData.password !== formData.confirmPassword) {
                setError("Passwords do not match");
                setIsLoading(false);
                return;
            }
            const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
            if (!passRegex.test(formData.password)) {
                setError("Password must be 8+ chars with 1 Uppercase, 1 Number, 1 Symbol");
                setIsLoading(false);
                return;
            }
        }

        if (!isCaptchaVerified) {
            setError("Please complete the Security Check (CAPTCHA)");
            setIsLoading(false);
            return;
        }

        try {
            const endpoint = isSignUp
                ? 'http://localhost:5000/api/auth/register'
                : 'http://localhost:5000/api/auth/login';

            const payload = {
                ...formData,
                role: userRole,
                name: formData.officerInCharge || formData.stationName // Ensure 'name' is sent
            };

            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const text = await res.text();
            let data;
            try {
                data = JSON.parse(text);
            } catch (e) {
                // If not JSON, use text response as message
                data = { message: text || 'Authentication failed' };
            }

            if (!res.ok) {
                throw new Error(data.message || 'Authentication failed');
            }

            if (isSignUp) {
                if (data.status === 'pending') {
                    // Show Generated ID
                    setSuccess(`Application Submitted! Your Official System ID is: ${data.stationId || 'Pending'}. Wait for verification.`);
                    setTimeout(() => setActiveTab('login'), 8000); // Give them time to copy it
                } else {
                    setSuccess('Registration Successful! Please log in.');
                    setActiveTab('login');
                }
            } else {
                // Login Success
                onAuthenticated(data);
            }

        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Left Brand Panel */}
            <div className={`hidden lg:flex flex-col relative w-5/12 p-12 overflow-hidden ${isPolice ? 'bg-blue-900' : 'bg-emerald-900'}`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>

                <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                        <Button
                            variant="ghost"
                            onClick={onBack}
                            className="text-white/70 hover:text-white hover:bg-white/10 -ml-4 mb-8"
                        >
                            <ChevronLeft className="w-5 h-5 mr-2" />
                            Back to Home
                        </Button>
                        <div className="flex items-center gap-3 mb-6">
                            <ThemeIcon className="w-12 h-12 text-white" />
                            <div>
                                <h1 className="text-2xl font-bold text-white tracking-wide uppercase">
                                    {isPolice ? 'Police Command' : 'Hospital Admin'}
                                </h1>
                                <p className="text-white/60 text-sm tracking-widest uppercase">Secure Portal</p>
                            </div>
                        </div>
                        <h2 className="text-4xl font-bold text-white leading-tight mb-6">
                            Authorized Information Management System
                        </h2>
                        <p className="text-white/70 text-lg leading-relaxed max-w-sm">
                            Access restricted {isPolice ? 'law enforcement' : 'medical'} tools.
                            Unauthorized access is prohibited and monitored.
                        </p>
                    </div>

                    {/* Stats/Badges */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <Lock className="w-6 h-6 text-white mb-2" />
                            <div className="text-2xl font-bold text-white">256-bit</div>
                            <div className="text-white/60 text-xs">Encryption Standard</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <CheckCircle2 className="w-6 h-6 text-white mb-2" />
                            <div className="text-2xl font-bold text-white">Verified</div>
                            <div className="text-white/60 text-xs">Official Personnel Only</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 overflow-y-auto">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-8">

                    {/* Header for Mobile (Hidden on Desktop) */}
                    <div className="lg:hidden mb-6 text-center">
                        <ThemeIcon className={`w-12 h-12 mx-auto mb-2 ${isPolice ? 'text-blue-600' : 'text-emerald-600'}`} />
                        <h2 className="text-2xl font-bold text-slate-900">
                            {isPolice ? 'Police Portal' : 'Hospital Portal'}
                        </h2>
                    </div>

                    {/* Tabs */}
                    <div className="grid grid-cols-2 bg-slate-100 rounded-lg p-1 mb-8">
                        <button
                            onClick={() => setActiveTab('login')}
                            className={`py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'login'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-500 hover:text-slate-900'
                                }`}
                        >
                            Secure Login
                        </button>
                        <button
                            onClick={() => {
                                setActiveTab('register');
                                // Auto Generate ID
                                const prefix = isPolice ? 'POL' : 'HOS';
                                const random = Math.floor(1000 + Math.random() * 9000);
                                setFormData(prev => ({ ...prev, stationId: `${prefix}-${random}` }));
                            }}
                            className={`py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'register'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-500 hover:text-slate-900'
                                }`}
                        >
                            Register Station
                        </button>
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    )}
                    {success && (
                        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                            <p className="text-sm text-green-600">{success}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Login Form */}
                        {activeTab === 'login' && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                <div className="space-y-2">
                                    <Label className="text-slate-600">Station ID or Official Email</Label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input
                                            placeholder="Enter ID or Email"
                                            className="pl-10"
                                            value={formData.stationId || formData.email}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (val.includes('@')) {
                                                    setFormData(p => ({ ...p, email: val, stationId: '' }));
                                                } else {
                                                    setFormData(p => ({ ...p, stationId: val, email: '' }));
                                                }
                                            }}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <PasswordField
                                        id="login-password"
                                        label="Password"
                                        value={formData.password}
                                        onChange={(val) => updateField('password', val)}
                                        placeholder="Enter your password"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Registration Form */}
                        {activeTab === 'register' && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                <div className="space-y-2">
                                    <Label className="text-slate-600">
                                        Station ID <span className="text-xs text-blue-600 font-normal">(Auto-Generated)</span>
                                    </Label>
                                    <div className="relative">
                                        <Shield className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input
                                            value={formData.stationId}
                                            readOnly
                                            className="pl-10 bg-slate-50 font-mono font-bold text-slate-600"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Station Name *</Label>
                                    <Input
                                        placeholder={isPolice ? "Central Police Station" : "City General Hospital"}
                                        value={formData.stationName}
                                        onChange={(e) => updateField('stationName', e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">State *</Label>
                                        <Input
                                            placeholder="State"
                                            value={formData.state}
                                            onChange={(e) => updateField('state', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">District *</Label>
                                        <Input
                                            placeholder="District"
                                            value={formData.district}
                                            onChange={(e) => updateField('district', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Contact *</Label>
                                    <Input
                                        placeholder="Phone"
                                        value={formData.phone}
                                        onChange={(e) => updateField('phone', e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Officer In-Charge *</Label>
                                    <Input
                                        placeholder="Full Name"
                                        value={formData.officerInCharge}
                                        onChange={(e) => updateField('officerInCharge', e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Official Email *</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                        <Input
                                            type="email"
                                            placeholder=".gov / .org"
                                            className="pl-10"
                                            value={formData.email}
                                            onChange={(e) => updateField('email', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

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
                        )}

                        <div className="mt-4">
                            <Captcha onVerify={setIsCaptchaVerified} />
                        </div>

                        <Button
                            type="submit"
                            className={`w-full h-12 text-lg mt-4 shadow-lg transition-all ${isPolice
                                ? 'bg-blue-700 hover:bg-blue-800'
                                : 'bg-emerald-600 hover:bg-emerald-700'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Processing...' : (activeTab === 'login' ? 'Access Portal' : 'Submit Registration')}
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>

                    </form>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                        <p className="text-xs text-slate-400">
                            Protected by SOSZN Government Gateway v2.4 <br />
                            Unauthorized access is a punishable offense.
                        </p>
                    </div>
                </div>
            </div >
        </div >
    );
}
