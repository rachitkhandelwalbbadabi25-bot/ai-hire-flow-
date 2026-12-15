import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ShieldCheck, ArrowRight, Loader2, CheckCircle2, Mail, Lock, User as UserIcon } from 'lucide-react';
import { signInWithGoogle, signInWithEmail, signUpWithEmail, resetPasswordWithEmail } from '../lib/firebase';
import HireFlowLogo from './HireFlowLogo';

interface AuthGateModalProps {
  isOpen: boolean;
  actionLabel: string;
  onClose: () => void;
  onSuccess?: () => void;
}

function formatFirebaseAuthError(err: any): string {
  const code = String(err?.code || '');
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect email or password. Please check your credentials or create an account.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Switch to Sign in instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Password is too weak. Please use at least 8 characters.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Please wait a minute before trying again.';
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Email sign-in is currently disabled. Please use Continue with Google.';
  }
  return err?.message || 'Sign-in could not be completed. Please try again.';
}

export default function AuthGateModal({
  isOpen,
  actionLabel,
  onClose,
  onSuccess
}: AuthGateModalProps) {
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const completeSuccess = () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setPassword('');
    onClose();
    if (onSuccess) {
      setTimeout(() => onSuccess(), 150);
    }
  };

  const handleGoogleSignIn = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      const signedInUser = await signInWithGoogle();
      if (signedInUser) {
        completeSuccess();
      }
    } catch (err: any) {
      if (
        err?.code !== 'auth/cancelled-popup-request' &&
        err?.code !== 'auth/popup-closed-by-user' &&
        err?.code !== 'auth/user-cancelled'
      ) {
        setErrorMsg('Google popup could not open. You can also sign in with Email below.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      if (authTab === 'signup') {
        await signUpWithEmail(displayName, email, password);
      } else {
        await signInWithEmail(email, password);
      }
      completeSuccess();
    } catch (err: any) {
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await resetPasswordWithEmail(email);
      setInfoMsg('Password reset link sent! Check your email inbox.');
    } catch (err: any) {
      setErrorMsg(formatFirebaseAuthError(err));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-gate-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Refined Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto bg-[var(--hf-surface)] border border-[var(--hf-border)] hf-glow-frame shadow-2xl rounded-2xl"
          >
            {/* Header strip */}
            <div className="px-5 py-4 border-b border-[var(--hf-border)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <HireFlowLogo className="w-6 h-6" />
                <span className="font-sans text-xs font-semibold text-[var(--hf-cta)]">
                  Free account required
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] hover:bg-[var(--hf-surface-secondary)] rounded-full transition-colors cursor-pointer"
                aria-label="Close sign in dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <h2
                  id="auth-gate-title"
                  className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--hf-text)] leading-snug"
                >
                  Sign in to {actionLabel}
                </h2>
                <p className="text-xs text-[var(--hf-text-secondary)] leading-relaxed">
                  Get <strong>150 free daily AI credits</strong>. Everything you entered on this page stays saved.
                </p>
              </div>

              {/* 1-Click Google OAuth */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isSubmitting}
                className="hf-btn-primary hf-specular-sweep w-full min-h-[44px] text-xs sm:text-sm font-semibold gap-2 disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting...</span>
                  </>
                ) : (
                  <>
                    <span>Continue with Google</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-[var(--hf-border)]" />
                <span className="px-3 text-[11px] font-medium text-[var(--hf-text-muted)]">
                  or continue with email
                </span>
                <div className="flex-grow border-t border-[var(--hf-border)]" />
              </div>

              {/* Mode Switcher: Sign In vs Create Account */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-[var(--hf-surface-secondary)] border border-[var(--hf-border)] rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('signin');
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  aria-pressed={authTab === 'signin'}
                  className={`relative py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    authTab === 'signin'
                      ? 'text-[var(--hf-text)]'
                      : 'text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)]'
                  }`}
                >
                  {authTab === 'signin' && (
                    <motion.span
                      layoutId="auth-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">Sign in</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('signup');
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  aria-pressed={authTab === 'signup'}
                  className={`relative py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    authTab === 'signup'
                      ? 'text-[var(--hf-text)]'
                      : 'text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)]'
                  }`}
                >
                  {authTab === 'signup' && (
                    <motion.span
                      layoutId="auth-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--hf-surface)] border border-[var(--hf-border)] shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">Create account</span>
                </button>
              </div>

              {/* Direct Email + Password Form */}
              <form onSubmit={handleEmailSubmit} className="space-y-3">
                {authTab === 'signup' && (
                  <div>
                    <label htmlFor="auth-display-name" className="block text-xs font-semibold text-[var(--hf-text)] mb-1">
                      Full name
                    </label>
                    <div className="relative">
                      <UserIcon className="w-3.5 h-3.5 text-[var(--hf-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="auth-display-name"
                        name="displayName"
                        type="text"
                        autoComplete="name"
                        maxLength={60}
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Alex Rivera"
                        aria-label="Full name"
                        className="w-full min-h-[40px] pl-9 pr-3 py-2 hf-input text-xs placeholder:text-[var(--hf-text-muted)]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-xs font-semibold text-[var(--hf-text)] mb-1">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[var(--hf-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-label="Email address"
                      className="w-full min-h-[40px] pl-9 pr-3 py-2 hf-input text-xs placeholder:text-[var(--hf-text-muted)]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="auth-password" className="block text-xs font-semibold text-[var(--hf-text)]">
                      Password
                    </label>
                    {authTab === 'signin' && (
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-[11px] font-medium text-[var(--hf-cta)] hover:underline cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-[var(--hf-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-password"
                      name="password"
                      type="password"
                      required
                      minLength={authTab === 'signup' ? 8 : 6}
                      autoComplete={authTab === 'signup' ? 'new-password' : 'current-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={authTab === 'signup' ? 'At least 8 characters' : 'Enter your password'}
                      aria-label="Password"
                      className="w-full min-h-[40px] pl-9 pr-3 py-2 hf-input text-xs placeholder:text-[var(--hf-text-muted)]"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[var(--hf-error)] bg-[var(--hf-error)]/10 border border-[var(--hf-error)]/25 rounded-lg px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                {infoMsg && (
                  <p role="status" className="text-xs font-medium text-[var(--hf-success)] bg-[var(--hf-mint)] border border-[var(--hf-success)]/25 rounded-lg px-3 py-2">
                    {infoMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hf-btn-secondary w-full min-h-[42px] text-xs font-semibold gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{authTab === 'signup' ? 'Creating account...' : 'Signing in...'}</span>
                    </>
                  ) : (
                    <span>{authTab === 'signup' ? 'Create free account' : 'Sign in with email'}</span>
                  )}
                </button>
              </form>

              {/* Quick Trust Strip */}
              <div className="pt-2 border-t border-[var(--hf-border)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--hf-text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[var(--hf-cta)]" /> 150 credits/day
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[var(--hf-success)]" /> No card needed
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[var(--hf-cta)]" /> Encrypted auth
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-1 text-xs font-medium text-[var(--hf-text-secondary)] hover:text-[var(--hf-text)] transition-colors cursor-pointer"
              >
                Keep exploring as guest
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
