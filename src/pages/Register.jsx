import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, Zap } from 'lucide-react';
import { toast } from 'react-toastify';
import api, { getErrorMessage } from '../api/axios';

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async ({ username, email, password }) => {
    setError('');
    try {
      await api.post('/auth/register', { username, email, password });
      toast.success('Account created! Check your email for the verification code.');
      navigate('/verify-otp', { state: { email }, replace: true });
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

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-4 py-10">
      <div className="mb-6 text-center">
        <div className="mb-4 flex items-center justify-center gap-2 text-accent">
          <Zap size={32} />
          <span className="text-3xl font-bold">Seven Store</span>
        </div>
        <h1 className="text-2xl font-bold text-fg">Create an account</h1>
        <p className="mt-2 text-muted">Join us and start shopping</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full space-y-5 rounded-2xl border border-line bg-surface-2 p-8 shadow-sm">
        {error && <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-500">{error}</div>}

        <div>
          <label htmlFor="username" className={label}>Username</label>
          <div className={wrap}>
            <User size={20} className="text-muted" />
            <input id="username" type="text" autoComplete="username" placeholder="johndoe" className={input}
              {...register('username', {
                required: 'Choose a username.',
                minLength: { value: 3, message: 'Username must be at least 3 characters.' },
              })} />
          </div>
          {errors.username && <p className={errText}>{errors.username.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className={label}>Email</label>
          <div className={wrap}>
            <Mail size={20} className="text-muted" />
            <input id="email" type="email" autoComplete="email" placeholder="you@example.com" className={input}
              {...register('email', {
                required: 'Enter your email address.',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
              })} />
          </div>
          {errors.email && <p className={errText}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className={label}>Password</label>
          <div className={wrap}>
            <Lock size={20} className="text-muted" />
            <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="••••••••" className={input}
              {...register('password', {
                required: 'Enter a password.',
                minLength: { value: 8, message: 'Password must be at least 8 characters.' },
              })} />
            <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label="Show or hide password" className="text-muted hover:text-fg">
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && <p className={errText}>{errors.password.message}</p>}
        </div>

        <button type="submit" disabled={isSubmitting}
          className="w-full rounded-xl bg-accent py-3.5 font-semibold text-accent-fg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? 'Creating account...' : 'Create Account'}
        </button>

        <p className="text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="font-semibold text-accent hover:underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
