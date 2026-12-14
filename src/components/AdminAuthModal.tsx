import { useEffect } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  Loader2,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { isAuthorizedAdminUser } from '../lib/firebase';

interface AdminAuthModalProps {
  isOpen: boolean;
  user: User | null;
  authError: string;
  isSigningIn: boolean;
  onClose: () => void;
  onGoogleSignIn: () => void;
  onSignOut: () => void;
}

export function AdminAuthModal({
  isOpen,
  user,
  authError,
  isSigningIn,
  onClose,
  onGoogleSignIn,
  onSignOut,
}: AdminAuthModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSigningIn) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isSigningIn, onClose]);

  if (!isOpen) return null;

  const isUnauthorizedSignedIn = Boolean(user && !isAuthorizedAdminUser(user));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-only-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#1E2125]/55 dark:bg-black/75 backdrop-blur-[3px]"
        onClick={() => {
          if (!isSigningIn) onClose();
        }}
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl bg-[#ECF0F3] dark:bg-[#101017] border border-white/80 dark:border-[#FF014F]/25 shadow-[0_24px_60px_rgba(15,23,42,0.28)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.78)] p-7 sm:p-8 text-center">
        <button
          type="button"
          onClick={onClose}
          disabled={isSigningIn}
          aria-label="Close popup"
          className="surface-btn absolute top-4 right-4 w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#64707D] dark:text-[#A1A1AA] hover:text-[#FF014F] disabled:opacity-50 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {isUnauthorizedSignedIn ? (
          <>
            <div className="w-14 h-14 rounded-2xl bg-[#FF014F]/10 text-[#FF014F] flex items-center justify-center mx-auto">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF014F]">
              Admin Only
            </p>
            <h2
              id="admin-only-modal-title"
              className="mt-1.5 text-2xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]"
            >
              Access Denied
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
              Signed in as{' '}
              <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC] break-all">
                {user?.email ?? 'Unknown account'}
              </span>
              . This area is restricted exclusively to the authorized
              administrator account.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onSignOut}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FF014F] hover:bg-[#D90042] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out &amp; Switch</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="surface-btn w-full sm:w-auto px-5 py-2.5 rounded-xl text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer min-h-[44px]"
              >
                Close
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="w-14 h-14 rounded-2xl bg-[#FF014F]/10 text-[#FF014F] flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF014F]">
              Admin Only
            </p>
            <h2
              id="admin-only-modal-title"
              className="mt-1.5 text-2xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]"
            >
              Restricted Access
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
              This section is for the site administrator only. Sign in with your
              authorized Google account to continue.
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-[#C81E3A]/30 bg-[#FFF1F2] dark:bg-[#230E16] p-3.5 text-left text-[12px] text-[#9F1239] dark:text-[#FDA4AF] flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onGoogleSignIn}
              disabled={isSigningIn}
              className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#FF014F] hover:bg-[#D90042] disabled:opacity-60 text-white text-[14px] font-semibold shadow-[0_8px_22px_rgba(255,1,79,0.28)] inline-flex items-center justify-center gap-2.5 cursor-pointer min-h-[46px]"
            >
              {isSigningIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in with Google...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign in with Google</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={isSigningIn}
              className="mt-3.5 text-[13px] font-semibold text-[#64707D] dark:text-[#A1A1AA] hover:text-[#FF014F] disabled:opacity-50 cursor-pointer"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}
