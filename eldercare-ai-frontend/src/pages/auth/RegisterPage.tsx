import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuthPageFrame, { AuthUnavailableNotice } from './AuthPageFrame';
import { register } from '../../services/authService';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setValidationError('');
    if (password !== confirmPassword) { setValidationError('The passwords do not match. Check both fields and try again.'); return; }
    if (!termsAccepted) { setValidationError('Please confirm that you understand this is a routine-monitoring service, not medical care.'); return; }
    setSubmitting(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
    } catch (reason) {
      setMessage(reason instanceof Error ? reason.message : 'Account registration is not available right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return <AuthPageFrame eyebrow="GET STARTED" title="Create your care account." detail="Set up a caregiver account when secure registration becomes available for this service.">
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>Your name<div className="auth-input-wrap"><UserRound size={17} aria-hidden="true" /><input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" required maxLength={100} /></div></label>
      <label>Email address<div className="auth-input-wrap"><Mail size={17} aria-hidden="true" /><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></div></label>
      <label>Password<div className="auth-input-wrap"><LockKeyhole size={17} aria-hidden="true" /><input type={passwordVisible ? 'text' : 'password'} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" required minLength={8} /><button className="password-toggle" type="button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'}>{passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
      <label>Confirm password<div className="auth-input-wrap"><LockKeyhole size={17} aria-hidden="true" /><input type={passwordVisible ? 'text' : 'password'} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Enter the same password again" required minLength={8} /></div></label>
      <label className="checkbox-label checkbox-label--terms"><input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} /><span>I understand Kindred Care supports routine tracking and is not medical advice or emergency care.</span></label>
      {validationError && <p className="auth-validation" role="alert">{validationError}</p>}
      {message && <AuthUnavailableNotice message={message} />}
      <button type="submit" className="button button--primary auth-submit" disabled={submitting}>{submitting ? 'Checking account service…' : 'Create account'}</button>
      <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      <p className="auth-demo-note">This form does not create a local or backend account. Authentication routes must be implemented before sign-up can work.</p>
    </form>
  </AuthPageFrame>;
}
