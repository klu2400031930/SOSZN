import { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

export default function Captcha({ onVerify }) {
    const [captchaCode, setCaptchaCode] = useState('');
    const [userInput, setUserInput] = useState('');
    const [verified, setVerified] = useState(false);

    const generateCaptcha = () => {
        const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let code = '';
        for (let i = 0; i < 5; i++) {
            code += chars[Math.floor(Math.random() * chars.length)];
        }
        setCaptchaCode(code);
        setUserInput('');
        setVerified(false);
        onVerify(false);
    };

    useEffect(() => {
        generateCaptcha();
    }, []);

    const handleChange = (e) => {
        const val = e.target.value.toUpperCase();
        setUserInput(val);
        if (val === captchaCode) {
            setVerified(true);
            onVerify(true);
        } else {
            setVerified(false);
            onVerify(false);
        }
    };

    return (
        <div className="space-y-2">
            <Label className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Security Check</Label>
            <div className="flex items-center gap-3">
                {/* Visual Captcha Box */}
                <div
                    className="h-10 px-4 bg-slate-200 border border-slate-300 rounded-md flex items-center justify-center font-mono text-xl font-bold tracking-widest text-slate-700 select-none relative overflow-hidden"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.05) 5px, rgba(0,0,0,0.05) 10px)'
                    }}
                >
                    <span className="blur-[0.5px]">{captchaCode}</span>
                </div>

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={generateCaptcha}
                    className="text-slate-400 hover:text-slate-600"
                    title="Refresh CAPTCHA"
                >
                    <RefreshCw className="w-4 h-4" />
                </Button>
            </div>

            <div className="relative">
                <Input
                    placeholder="Enter Code"
                    value={userInput}
                    onChange={handleChange}
                    className={`font-mono uppercase ${verified ? 'border-green-500 focus-visible:ring-green-500' : ''}`}
                    maxLength={5}
                />
                {verified && (
                    <div className="absolute right-3 top-2.5 text-green-500 animate-in zoom-in">
                        <CheckCircle2 className="w-5 h-5" />
                    </div>
                )}
            </div>
        </div>
    );
}
