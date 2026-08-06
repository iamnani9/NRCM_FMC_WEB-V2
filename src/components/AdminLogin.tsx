import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, Sparkles, AlertTriangle, KeyRound } from 'lucide-react';
import type { AdminUser } from '../types/auth';
import { AuthService } from '../services/authService';

interface AdminLoginProps {
  onLoginSuccess: (user: AdminUser) => void;
  onReturnHome: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onReturnHome }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [forgotMsg, setForgotMsg] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email address and password.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      // Simulate high-performance secure token verification delay for smooth UX
      await new Promise(r => setTimeout(r, 600));

      const result = await AuthService.login(email, password, rememberMe);

      if (result.success && result.user) {
        onLoginSuccess(result.user);
      } else {
        setErrorMsg(result.error || 'Authentication failed. Please check your credentials.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrorMsg('A network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillQuickPreset = (presetEmail: string, presetPass: string) => {
    setEmail(presetEmail);
    setPassword(presetPass);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between relative overflow-hidden font-mono pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      
      {/* Cinematic Background Lighting & Lens Flare FX */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#C1121F]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#C1121F]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="film-grain z-0 opacity-40" />

      {/* Top Header Return Link */}
      <div className="relative z-10 max-w-5xl mx-auto w-full flex items-center justify-between">
        <button
          onClick={onReturnHome}
          className="text-xs text-[#B7B7B7] hover:text-white transition-colors flex items-center space-x-2"
        >
          <span>← Return to Public Website</span>
        </button>
        <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Auth Gateway Active</span>
        </span>
      </div>

      {/* Main Authentication Card */}
      <div className="relative z-10 max-w-md w-full mx-auto my-auto py-8">
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/15 relative crimson-glow backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.9)] space-y-8">
          
          {/* Logo & Header Title */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-black border border-white/20 p-1 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(193,18,31,0.4)]">
              <img src="/logo.png" alt="NRCM FMC Official Logo" className="w-full h-full object-cover rounded-xl" />
            </div>
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs text-[#C1121F] font-bold uppercase tracking-widest bg-[#C1121F]/10 border border-[#C1121F]/30 px-3 py-1 rounded-full mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NRCM-FMC CMS</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                Official Administration <span className="text-gradient-crimson italic">Panel</span>
              </h1>
              <p className="text-xs text-[#B7B7B7] mt-1 font-light">
                Sign in with authorized administrator credentials.
              </p>
            </div>
          </div>

          {/* Error Alert Message Banner */}
          {errorMsg && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start space-x-3 font-mono animate-shake">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div className="leading-relaxed">{errorMsg}</div>
            </div>
          )}

          {/* Forgot Password Modal Info */}
          {forgotMsg && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1 font-mono">
              <div className="font-bold uppercase flex items-center space-x-1.5">
                <KeyRound className="w-4 h-4" />
                <span>Password Reset Notice</span>
              </div>
              <p className="text-[11px] leading-relaxed text-amber-200/90">
                To reset password for Nani, Mojesh, or Faculty accounts, contact Super Admin office at <strong className="text-white">nrcmfmc@gmail.com</strong> or call <strong className="text-white">+91 8919786462</strong>.
              </p>
              <button 
                onClick={() => setForgotMsg(false)} 
                className="text-[10px] underline text-amber-300 hover:text-white pt-1 block"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Form Controls */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="text-[11px] uppercase tracking-wider text-[#B7B7B7] block mb-1.5 font-bold">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#B7B7B7]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nani@nrcm-fmc.org"
                  className="w-full bg-[#181818]/90 border border-white/15 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white focus:border-[#C1121F] outline-none transition-all font-mono"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] uppercase tracking-wider text-[#B7B7B7] block font-bold">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotMsg(true)}
                  className="text-[10px] text-[#C1121F] hover:underline uppercase font-bold"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#B7B7B7]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#181818]/90 border border-white/15 rounded-2xl pl-11 pr-11 py-3.5 text-sm text-white focus:border-[#C1121F] outline-none transition-all font-mono"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#B7B7B7] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center justify-between text-xs text-[#B7B7B7]">
              <label className="flex items-center space-x-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-white/20 bg-[#181818] text-[#C1121F] focus:ring-[#C1121F] accent-[#C1121F]"
                />
                <span>Remember me for 30 days</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#C1121F] to-[#900C16] text-white font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-[0_0_30px_rgba(193,18,31,0.6)] transition-all flex items-center justify-center space-x-2 disabled:opacity-50 btn-cinematic"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Authenticating Credentials...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Sign In To Admin CMS</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Authorized Accounts Selector */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <span className="text-[10px] text-[#B7B7B7] uppercase font-bold tracking-wider block text-center">
              Authorized Executive Accounts:
            </span>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => fillQuickPreset('nani@nrcm-fmc.org', 'nani2026')}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left space-y-0.5 transition-all group"
              >
                <div className="font-bold text-white group-hover:text-[#C1121F]">Nani</div>
                <div className="text-[9px] text-[#B7B7B7]">Creative Director</div>
              </button>
              <button
                type="button"
                onClick={() => fillQuickPreset('mojesh@nrcm-fmc.org', 'mojesh2026')}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left space-y-0.5 transition-all group"
              >
                <div className="font-bold text-white group-hover:text-[#C1121F]">Mojesh</div>
                <div className="text-[9px] text-[#B7B7B7]">President</div>
              </button>
            </div>
            <button
              type="button"
              onClick={() => fillQuickPreset('nrcmfmc@gmail.com', 'fmc2026')}
              className="w-full p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-center text-[10px] text-white/80 hover:text-white transition-all block"
            >
              Sign in as <span className="font-bold text-white">Super Admin (nrcmfmc@gmail.com)</span>
            </button>
          </div>

        </div>
      </div>

      {/* Footer Branding */}
      <div className="relative z-10 text-center text-[11px] text-[#B7B7B7]">
        © {new Date().getFullYear()} NRCM-FMC Authorization Engine • Built for NRCM Student Directors & Administrators
      </div>

    </div>
  );
};
