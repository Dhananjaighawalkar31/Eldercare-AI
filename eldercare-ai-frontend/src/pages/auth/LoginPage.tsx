import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthPageFrame, { AuthUnavailableNotice } from './AuthPageFrame';
import { login } from '../../services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
    } catch (reason) {
      setMessage(reason instanceof Error ? reason.message : 'Sign-in is not available right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return <AuthPageFrame eyebrow="WELCOME BACK" title="Log in to your care space." detail="Sign-in is shown here for the planned account experience. The current backend does not yet provide authentication." compact>
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>Email address<div className="auth-input-wrap"><Mail size={17} aria-hidden="true" /><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></div></label>
      <label>Password<div className="auth-input-wrap"><LockKeyhole size={17} aria-hidden="true" /><input type={passwordVisible ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required minLength={8} /><button className="password-toggle" type="button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'}>{passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
      <div className="auth-form__row"><label className="checkbox-label"><input type="checkbox" /> <span>Remember this device</span></label><Link to="/forgot-password">Forgot password?</Link></div>
      {message && <AuthUnavailableNotice message={message} />}
      <button type="submit" className="button button--primary auth-submit" disabled={submitting}>{submitting ? 'Checking access…' : 'Log in'}</button>
      <p className="auth-switch">New to Kindred Care? <Link to="/register">Create an account</Link></p>
      <p className="auth-demo-note">No account or session is created by this form. It reports that backend sign-in is not connected.</p>
    </form>
  </AuthPageFrame>;
}
