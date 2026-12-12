import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, KeyRound, Lock, Mail, Zap } from 'lucide-react';
import { toast } from 'react-toastify';
import api, { getErrorMessage } from '../api/axios';

const API = {
  sendOtp: '/auth/forgot-password/send-otp',
  verifyOtp: '/auth/forgot-password/verify-otp',
};

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0 = enter email, 1 = enter code + new password
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const emailForm = useForm();
  const resetForm = useForm();

  const sendCode = async (addr) => {
    setError('');
    setSending(true);
    try {
      await api.post(API.sendOtp, { email: addr });
      setEmail(addr);
      setStep(1);
      toast.success('We sent a reset code to your email');
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setSending(false);
    }
  };

  const onReset = async ({ otp, newPassword }) => {
    setError('');
    try {
      await api.post(API.verifyOtp, { email, otp, newPassword });
      toast.success('Password changed. You can sign in now.');
      navigate('/login', { replace: true });
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  const label = 'mb-2 block text-sm font-medium text-muted';
  const wrap = 'flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 focus-within:border-accent';
  const input = 'w-full bg-transparent text-fg placeholder:text-muted outline-none';
  const errText = 'mt-1 text-sm text-rose-500';
  const primary = 'w-full rounded-xl bg-accent py-3.5 font-semibold text-accent-fg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60';

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-4 py-12">
      <div className="mb-8 text-center">
        <Zap size={48} className="mx-auto mb-4 text-accent" />
        <h1 className="text-3xl font-bold text-fg">{step === 0 ? 'Forgot Password?' : 'Reset Password'}</h1>
        <p className="mt-2 text-muted">
          {step === 0
            ? "Enter your email and we'll send you a reset code"
            : <>We sent a code to <span className="font-semibold text-fg-soft">{email}</span></>}
        </p>
      </div>

      <div className="w-full rounded-2xl border border-line bg-surface-2 p-8 shadow-sm">
        {error && <div role="alert" className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-500">{error}</div>}

        {step === 0 ? (
          <form key="email-step" onSubmit={emailForm.handleSubmit(({ email: e }) => sendCode(e))} noValidate className="space-y-5">
            <div>
              <label htmlFor="email" className={label}>Email</label>
              <div className={wrap}>
                <Mail size={20} className="text-muted" />
                <input id="email" type="email" autoComplete="email" placeholder="you@example.com" className={input}
                  {...emailForm.register('email', {
                    required: 'Enter your email address.',
                    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
                  })} />
              </div>
              {emailForm.formState.errors.email && <p className={errText}>{emailForm.formState.errors.email.message}</p>}
            </div>

            <button type="submit" disabled={sending} className={primary}>
              {sending ? 'Sending...' : 'Send Reset Code'}
            </button>
          </form>
        ) : (
          <form key="reset-step" onSubmit={resetForm.handleSubmit(onReset)} noValidate className="space-y-5">
            <div>
              <label htmlFor="otp" className={label}>Reset code</label>
              <div className={wrap}>
                <KeyRound size={20} className="text-muted" />
                <input id="otp" type="text" inputMode="numeric" autoComplete="one-time-code" placeholder="Code from your email" className={input}
                  {...resetForm.register('otp', { required: 'Enter the code we sent you.' })} />
              </div>
              {resetForm.formState.errors.otp && <p className={errText}>{resetForm.formState.errors.otp.message}</p>}
            </div>

            <div>
              <label htmlFor="newPassword" className={label}>New password</label>
              <div className={wrap}>
                <Lock size={20} className="text-muted" />
                <input id="newPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="••••••••" className={input}
                  {...resetForm.register('newPassword', {
                    required: 'Enter a new password.',
                    minLength: { value: 8, message: 'Password must be at least 8 characters.' },
                  })} />
                <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label="Show or hide password" className="text-muted hover:text-fg">
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {resetForm.formState.errors.newPassword && <p className={errText}>{resetForm.formState.errors.newPassword.message}</p>}
            </div>

            <button type="submit" disabled={resetForm.formState.isSubmitting} className={primary}>
              {resetForm.formState.isSubmitting ? 'Saving...' : 'Reset Password'}
            </button>

            <div className="flex items-center justify-between text-sm">
              <button type="button" disabled={sending} onClick={() => sendCode(email)} className="font-semibold text-accent hover:underline disabled:opacity-60">
                {sending ? 'Sending...' : 'Resend code'}
              </button>
              <button type="button" onClick={() => { setStep(0); setError(''); resetForm.reset(); }} className="text-muted hover:text-fg">
                Change email
              </button>
            </div>
          </form>
        )}

        <p className="mt-6 text-center text-muted">
          Remember your password? <Link to="/login" className="font-semibold text-accent hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
