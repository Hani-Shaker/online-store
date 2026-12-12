import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { toast } from 'react-toastify';
import api, { getErrorMessage } from '../api/axios';

const LENGTH = 6;
const RESEND_AFTER = 60; // seconds before "Resend" is enabled

export default function VerifyOtp() {
  const navigate = useNavigate();
  const registration = useLocation().state?.registration;

  const [digits, setDigits] = useState(Array(LENGTH).fill(''));
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_AFTER);
  const refs = useRef([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  // Opened directly (refresh / typed URL): there is nothing to verify
  if (!registration?.email) return <Navigate to="/register" replace />;

  const setAt = (i, v) => setDigits((d) => d.map((x, idx) => (idx === i ? v : x)));

  const onChange = (i, e) => {
    const v = e.target.value.replace(/\D/g, '').slice(-1);
    setAt(i, v);
    if (v && i < LENGTH - 1) refs.current[i + 1]?.focus();
  };

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < LENGTH - 1) refs.current[i + 1]?.focus();
  };

  const onPaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, LENGTH);
    if (!text) return;
    e.preventDefault();
    setDigits(Array.from({ length: LENGTH }, (_, i) => text[i] || ''));
    refs.current[Math.min(text.length, LENGTH - 1)]?.focus();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const otp = digits.join('');
    if (otp.length < LENGTH) { setError(`Enter the ${LENGTH}-digit code.`); return; }
    setError('');
    setVerifying(true);
    try {
      await api.post('/auth/verify-otp', { email: registration.email, otp });
      toast.success('Email verified! You can sign in now.');
      navigate('/login', { replace: true });
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setVerifying(false);
    }
  };

  const resend = async () => {
    setError('');
    setResending(true);
    try {
      await api.post('/auth/register/send-otp', registration);
      toast.success('A new code was sent to your email');
      setDigits(Array(LENGTH).fill(''));
      setCooldown(RESEND_AFTER);
      refs.current[0]?.focus();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-4 py-12">
      <div className="mb-8 text-center">
        <MailCheck size={48} className="mx-auto mb-4 text-accent" />
        <h1 className="text-3xl font-bold text-fg">Verify your email</h1>
        <p className="mt-2 text-muted">
          Enter the 6-digit code we sent to <span className="font-semibold text-fg-soft">{registration.email}</span>
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="w-full space-y-5 rounded-2xl border border-line bg-surface-2 p-8 shadow-sm">
        {error && <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-500">{error}</div>}

        <div className="flex justify-between gap-2" onPaste={onPaste}>
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => (refs.current[i] = el)}
              value={d}
              onChange={(e) => onChange(i, e)}
              onKeyDown={(e) => onKeyDown(i, e)}
              onFocus={(e) => e.target.select()}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              autoFocus={i === 0}
              maxLength={1}
              aria-label={`Digit ${i + 1}`}
              className="h-14 w-full min-w-0 rounded-xl border border-line bg-surface text-center text-2xl font-bold text-fg outline-none focus:border-accent"
            />
          ))}
        </div>

        <button type="submit" disabled={verifying}
          className="w-full rounded-xl bg-accent py-3.5 font-semibold text-accent-fg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
          {verifying ? 'Verifying...' : 'Verify'}
        </button>

        <div className="text-center text-sm text-muted">
          Didn't get the code or it expired?{' '}
          <button type="button" onClick={resend} disabled={resending || cooldown > 0}
            className="font-semibold text-accent hover:underline disabled:cursor-not-allowed disabled:no-underline disabled:opacity-60">
            {resending ? 'Sending...' : cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
          </button>
        </div>

        <p className="text-center text-sm text-muted">
          Wrong details? <Link to="/register" className="font-semibold text-accent hover:underline">Back to sign up</Link>
        </p>
      </form>
    </div>
  );
}
