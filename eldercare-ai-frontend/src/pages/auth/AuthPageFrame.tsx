import { HeartHandshake, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';

interface AuthPageFrameProps {
  eyebrow: string;
  title: string;
  detail: string;
  children: ReactNode;
  compact?: boolean;
}

export default function AuthPageFrame({ eyebrow, title, detail, children, compact = false }: AuthPageFrameProps) {
  return <section className={`auth-page${compact ? ' auth-page--compact' : ''}`}>
    <div className="auth-card">
      <div className="auth-card__form"><div className="auth-card__mobile-mark"><HeartHandshake size={20} /> kindred care</div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="auth-card__intro">{detail}</p>{children}</div>
      <aside className="auth-card__aside"><div className="auth-aside__icon"><HeartHandshake size={24} /></div><p className="eyebrow eyebrow--light">CARE IN VIEW</p><h2>Keep the care team close to the day.</h2><p>Review the routines and alerts your family has recorded in one clear workspace.</p><div className="auth-aside__note"><ShieldCheck size={16} /><span>Routine support, not medical advice</span></div><div className="auth-aside__decor" aria-hidden="true"><span /><span /><span /></div></aside>
    </div>
  </section>;
}

export function AuthUnavailableNotice({ message }: { message: string }) {
  return <div className="auth-unavailable" role="alert"><ShieldCheck size={18} /><p><strong>Account service not connected</strong><span>{message}</span></p></div>;
}
