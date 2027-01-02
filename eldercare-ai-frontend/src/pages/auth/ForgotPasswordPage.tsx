import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthPageFrame, { AuthUnavailableNotice } from './AuthPageFrame';
import { requestPasswordReset } from '../../services/authService';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    try {
      await requestPasswordReset(email.trim());
    } catch (reason) {
      setMessage(reason instanceof Error ? reason.message : 'Password reset is not available right now.');
    }
  }

  return <AuthPageFrame eyebrow="ACCOUNT HELP" title="Reset your password." detail="Enter the email address associated with your caregiver account." compact>
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>Email address<div className="auth-input-wrap"><Mail size={17} aria-hidden="true" /><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></div></label>
      {message && <AuthUnavailableNotice message={message} />}
      <button type="submit" className="button button--primary auth-submit">Request password reset</button>
      <p className="auth-switch"><Link to="/login">Back to log in</Link></p>
      <p className="auth-demo-note">The current backend has no password-reset route, so no email will be sent.</p>
    </form>
  </AuthPageFrame>;
}
