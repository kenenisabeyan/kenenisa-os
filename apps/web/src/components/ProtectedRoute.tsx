import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/useAuth.js';
import { BrandAvatar } from './common/BrandAvatar.js';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authState, isLoading } = useAuth();
  const location = useLocation();
  const [isSlowWakeup, setIsSlowWakeup] = useState(false);

  const pendingAuth = isLoading || authState === 'UNKNOWN';

  useEffect(() => {
    if (!pendingAuth) {
      setIsSlowWakeup(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setIsSlowWakeup(true);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [pendingAuth]);

  if (pendingAuth) {
    return (
      <div className="min-h-dvh bg-[#F8FAFC] flex flex-col items-center justify-center p-4 text-center">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-600 rounded-full animate-spin"></div>
          <div className="absolute inset-1.5 rounded-full overflow-hidden flex items-center justify-center pointer-events-none">
            <BrandAvatar sizeClassName="w-full h-full" pixelSize={52} shadowClassName="" />
          </div>
        </div>
        <p className="mt-4 text-slate-600 text-sm font-semibold animate-pulse">
          Authenticating KENENISA OS...
        </p>
        {isSlowWakeup && (
          <p className="mt-2 max-w-xs text-xs text-slate-500 leading-relaxed">
            Waking backend instance from inactivity after deployment. This may take up to 50 seconds on free tier...
          </p>
        )}
      </div>
    );
  }

  if (authState === 'UNAUTHENTICATED') {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
