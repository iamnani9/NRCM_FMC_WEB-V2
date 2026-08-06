import React from 'react';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';

interface AccessDeniedProps {
  onReturnHome: () => void;
  onTryLogin?: () => void;
  userEmail?: string;
}

export const AccessDenied: React.FC<AccessDeniedProps> = ({ onReturnHome, onTryLogin, userEmail }) => {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between relative overflow-hidden font-mono pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      
      {/* Background Lighting Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full mx-auto my-auto text-center">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-red-500/30 relative space-y-6 shadow-[0_0_50px_rgba(193,18,31,0.2)]">
          
          <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-red-500 animate-pulse">
            <ShieldAlert className="w-10 h-10" />
          </div>

          <div>
            <span className="text-4xl sm:text-6xl font-black text-red-500 font-mono tracking-wider block">
              403
            </span>
            <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mt-2">
              Access Denied
            </h1>
            {userEmail && (
              <div className="text-xs text-[#B7B7B7] font-mono mt-1 px-3 py-1 rounded bg-white/5 border border-white/10 inline-block">
                Account: {userEmail}
              </div>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#B7B7B7] font-light leading-relaxed max-w-md mx-auto">
            You do not have permission to access the NRCM-FMC Administration Panel. This gateway is strictly reserved for authorized executive officers (Super Admin, President, Creative Director, & Faculty Advisors).
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onReturnHome}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Website</span>
            </button>
            {onTryLogin && (
              <button
                onClick={onTryLogin}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#C1121F] hover:bg-[#a00e19] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(193,18,31,0.5)]"
              >
                <Lock className="w-4 h-4" />
                <span>Sign In With Executive Account</span>
              </button>
            )}
          </div>

        </div>
      </div>

      <div className="relative z-10 text-center text-[11px] text-[#B7B7B7]">
        NRCM-FMC Security System • Security Logged & Enforced
      </div>

    </div>
  );
};
