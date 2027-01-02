import { Activity, BellRing, ClipboardList, HeartHandshake, LayoutDashboard, Pill, UsersRound } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import type { Elder } from '../types/api';

const navigation = [
  { to: '/app/overview', label: 'Overview', icon: LayoutDashboard },
  { to: '/app/elders', label: 'Elders', icon: HeartHandshake },
  { to: '/app/caregivers', label: 'Caregivers', icon: UsersRound },
  { to: '/app/medications', label: 'Medications', icon: Pill },
  { to: '/app/daily-logs', label: 'Daily logs', icon: ClipboardList },
  { to: '/app/alerts', label: 'Alerts', icon: BellRing },
];

interface AppShellProps {
  elders: Elder[];
  eldersLoading: boolean;
  selectedElderId: number | null;
  onSelectElder: (id: number | null) => void;
}

export default function AppShell({ elders, eldersLoading, selectedElderId, onSelectElder }: AppShellProps) {
  return (
    <div className="app-frame">
      <aside className="sidebar" aria-label="Main navigation">
        <Link className="brand" to="/app/overview" aria-label="Kindred Care overview">
          <span className="brand__symbol"><HeartHandshake size={22} strokeWidth={2.2} /></span>
          <span><strong>kindred</strong><small>CARE MONITOR</small></span>
        </Link>
        <div className="sidebar__label">WORKSPACE</div>
        <nav className="side-nav">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `side-nav__link${isActive ? ' is-active' : ''}`}>
              <Icon size={19} strokeWidth={1.9} aria-hidden="true" /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__note"><span className="sidebar__note-dot" />Connected to your care workspace</div>
        <Link className="workspace-site-link" to="/">Visit the public website</Link>
        <div className="sidebar__footer"><span className="avatar avatar--small">K</span><span><strong>Care team</strong><small>Wellbeing monitor</small></span></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar__mobile-brand"><HeartHandshake size={20} /> kindred care</div>
          <div className="topbar__context"><Activity size={16} aria-hidden="true" /><span>Care workspace</span></div>
          <label className="elder-picker"><span>Viewing</span>
            <select aria-label="Select elder" value={selectedElderId ?? ''} onChange={(event) => onSelectElder(event.target.value ? Number(event.target.value) : null)} disabled={eldersLoading}>
              <option value="">Select an elder</option>
              {elders.map((elder) => <option key={elder.id} value={elder.id}>{elder.name}</option>)}
            </select>
          </label>
        </header>
        <div className="content-area"><Outlet /></div>
        <footer className="app-footer"><span>Kindred Care · Elder Care AI Wellbeing Monitor</span><span>Wellbeing insights, not medical advice</span></footer>
      </main>
    </div>
  );
}
