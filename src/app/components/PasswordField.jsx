import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';

export default function PasswordField({
    id,
    label = "Password",
    value,
    onChange,
    placeholder = "Enter a secure password",
    showStrength = false,
    helperText,
    error,
    className
}) {
    const [show, setShow] = useState(false);
    const [touched, setTouched] = useState(false);

    // Strength Calculation
    const getStrength = (pass) => {
        if (!pass) return { label: '', color: 'bg-transparent', width: '0%' };
        let score = 0;
        if (pass.length >= 8) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;

        if (score <= 2) return { label: 'Weak', color: 'bg-red-500', width: '33%' };
        if (score === 3) return { label: 'Medium', color: 'bg-yellow-500', width: '66%' };
        return { label: 'Strong', color: 'bg-green-500', width: '100%' };
    };

    const strength = getStrength(value);

    return (
        <div className={`space-y-2 ${className}`}>
            <Label htmlFor={id} className="text-slate-600 font-medium">{label}</Label>
            <div className="relative">
                <Input
                    id={id}
                    type={show ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={() => setTouched(true)}
                    placeholder={placeholder}
                    className={`pr-10 bg-white border-slate-200 ${error && touched ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                />
                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    tabIndex="-1"
                >
                    {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
            </div>

            {/* Strength Indicator */}
            {showStrength && value && (
                <div className="flex items-center gap-2 mt-1 animate-in fade-in slide-in-from-top-1">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-500 ease-out ${strength.color}`}
                            style={{ width: strength.width }}
                        ></div>
                    </div>
                    <span className="text-xs text-slate-500 font-medium w-12 text-right">{strength.label}</span>
                </div>
            )}

            {/* Helper Text or Error */}
            <div className="min-h-[20px]">
                {error && touched ? (
                    <p className="text-xs text-red-500 animate-in slide-in-from-top-1">{error}</p>
                ) : (
                    helperText && (
                        <p className="text-xs text-slate-400 leading-tight">{helperText}</p>
                    )
                )}
            </div>
        </div>
    );
}
