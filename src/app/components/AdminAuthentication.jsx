import { useState } from 'react';
import { Shield, Lock, User, Mail, ArrowRight, CheckCircle2, AlertCircle, ChevronLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import PasswordField from './PasswordField';
import Captcha from './Captcha';

export default function AdminAuthentication({ onAuthenticated, onBack }) {
    const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
    const [isLoading, setIsLoading] = useState(false);
    const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        stationId: '', // For login
        phone: '0000000000' // Placeholder required by backend
    });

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
                role: 'admin',
                stationName: 'Admin HQ', // Placeholder
                state: 'Global',
                district: 'Global'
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
                    setSuccess(`Request Submitted! Your Admin ID is: ${data.stationId}. Wait for Super Admin approval.`);
                    setTimeout(() => setActiveTab('login'), 8000);
                } else {
                    setSuccess(`Admin Account Created! Your ID is: ${data.stationId}. You are the Super Admin.`);
                    // Auto login logic could go here, but let's force re-login for security
                    setTimeout(() => setActiveTab('login'), 3000);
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
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800 p-8 relative z-10">

                <Button variant="ghost" onClick={onBack} className="absolute top-4 left-4 text-slate-400 hover:text-white">
                    <ChevronLeft className="w-5 h-5" />
                </Button>

                <div className="text-center mb-8 mt-4">
                    <div className="bg-slate-800 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center border border-slate-700 shadow-inner">
                        <Shield className="w-10 h-10 text-purple-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white tracking-wide">Admin Portal</h2>
                    <p className="text-slate-400 text-sm mt-1">Restricted Access Level 5</p>
                </div>

                {/* Tabs */}
                <div className="grid grid-cols-2 bg-slate-950 rounded-lg p-1 mb-8 border border-slate-800">
                    <button
                        onClick={() => setActiveTab('login')}
                        className={`py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'login'
                            ? 'bg-slate-800 text-white shadow-sm border border-slate-700'
                            : 'text-slate-500 hover:text-slate-300'
                            }`}
                    >
                        Sign In
                    </button>
                    <button
                        onClick={() => {
                            setActiveTab('register');
                            // Auto Generate ID Preview
                            const random = Math.floor(1000 + Math.random() * 9000);
                            setFormData(prev => ({ ...prev, stationId: `ADM-${random}` }));
                        }}
                        className={`py-2 text-sm font-semibold rounded-md transition-all ${activeTab === 'register'
                            ? 'bg-slate-800 text-white shadow-sm border border-slate-700'
                            : 'text-slate-500 hover:text-slate-300'
                            }`}
                    >
                        Request Access
                    </button>
                </div>

                {/* Messages */}
                {error && (
                    <div className="mb-6 p-4 bg-red-950/50 border border-red-900/50 rounded-lg flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-red-400">{error}</p>
                    </div>
                )}
                {success && (
                    <div className="mb-6 p-4 bg-green-950/50 border border-green-900/50 rounded-lg flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-green-400">{success}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Login Form */}
                    {activeTab === 'login' && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                            <div className="space-y-2">
                                <Label className="text-slate-400">Admin ID or Email</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                    <Input
                                        placeholder="ADM-XXXX"
                                        className="pl-10 bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus:border-purple-500"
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
                            <PasswordField
                                id="login-password"
                                label="Password"
                                value={formData.password}
                                onChange={(val) => updateField('password', val)}
                                placeholder="Enter your password"
                            />
                        </div>
                    )}

                    {/* Registration Form */}
                    {activeTab === 'register' && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">

                            <div className="space-y-2">
                                <Label className="text-slate-400">
                                    Admin ID <span className="text-xs text-purple-500 font-normal">(Auto-Generated)</span>
                                </Label>
                                <div className="relative">
                                    <Shield className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                    <Input
                                        value={formData.stationId}
                                        readOnly
                                        className="pl-10 bg-slate-950 border-slate-800 text-slate-500 font-mono font-bold"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-slate-400">Full Name</Label>
                                <Input
                                    placeholder="Administrator Name"
                                    className="bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus:border-purple-500"
                                    value={formData.name}
                                    onChange={(e) => updateField('name', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-slate-400">Official Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                    <Input
                                        type="email"
                                        placeholder="admin@soszn.gov"
                                        className="pl-10 bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus:border-purple-500"
                                        value={formData.email}
                                        onChange={(e) => updateField('email', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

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
                    )}

                    <div className="mt-4">
                        <Captcha onVerify={setIsCaptchaVerified} />
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-12 text-lg mt-6 shadow-lg shadow-purple-900/20 bg-purple-700 hover:bg-purple-600 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Processing...' : (activeTab === 'login' ? 'Authenticate' : 'Request Access')}
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>

                </form>
            </div>
        </div>
    );
}
