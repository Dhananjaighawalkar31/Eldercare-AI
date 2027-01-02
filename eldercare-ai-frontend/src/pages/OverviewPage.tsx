import { useCallback } from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, HeartPulse, Plus, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState, PageHeading } from '../components/Feedback';
import { useApiResource } from '../hooks/useApiResource';
import { getAlerts, getDailyLogs, getMedications } from '../services/api';
import type { AlertHistory, DailyLog, Elder, MedicationSchedule } from '../types/api';
import { formatDate, formatTime, initials } from '../utils/format';

export default function OverviewPage({ elder }: { elder: Elder | null }) {
  const elderId = elder?.id;
  const loadLogs = useCallback(() => elderId ? getDailyLogs(elderId, 30) : Promise.resolve<DailyLog[]>([]), [elderId]);
  const loadAlerts = useCallback(() => elderId ? getAlerts(elderId) : Promise.resolve<AlertHistory[]>([]), [elderId]);
  const loadMedications = useCallback(() => elderId ? getMedications(elderId) : Promise.resolve<MedicationSchedule[]>([]), [elderId]);
  const logs = useApiResource(loadLogs, elderId !== undefined);
  const alerts = useApiResource(loadAlerts, elderId !== undefined);
  const medications = useApiResource(loadMedications, elderId !== undefined);
  const latestLog = logs.data?.[0];
  const openAlerts = alerts.data?.filter((alert) => !alert.resolved) ?? [];

  return <>
    <PageHeading eyebrow="YOUR CARE SPACE" title="A little more peace of mind." detail="A clear view of the routines and updates your care team has recorded." />
    {!elder ? <section className="panel overview-empty"><EmptyState title="Start with an elder profile" detail="Create a profile to begin viewing daily logs, medication schedules, and alerts from your backend." /><Link className="button button--primary" to="/app/elders"><Plus size={17} /> Add elder</Link></section> : <>
      <section className="welcome-card">
        <div className="welcome-card__identity"><div className="avatar avatar--large">{initials(elder.name)}</div><div><p className="eyebrow eyebrow--light">SELECTED PROFILE</p><h2>{elder.name}</h2><p>{elder.address || 'Care profile'}{elder.dateOfBirth ? ` · Born ${formatDate(elder.dateOfBirth)}` : ''}</p></div></div>
        <div className="welcome-card__baseline"><span><Clock3 size={17} /> Usual wake time</span><strong>{formatTime(elder.baselineWakeTime)}</strong><span><HeartPulse size={17} /> Usual bedtime</span><strong>{formatTime(elder.baselineSleepTime)}</strong></div>
      </section>

      <div className="section-title-row"><div><p className="eyebrow">AT A GLANCE</p><h2>Recent care activity</h2></div><Link className="text-link" to="/app/daily-logs">View daily logs <ArrowRight size={16} /></Link></div>
      <div className="stat-grid">
        <article className="stat-card stat-card--sage"><div className="stat-card__icon"><CalendarDays size={19} /></div><span>Logs in the last 30 days</span><strong>{logs.loading ? '—' : logs.data?.length ?? '—'}</strong><small>Based on recorded backend entries</small></article>
        <article className="stat-card stat-card--amber"><div className="stat-card__icon"><ShieldCheck size={19} /></div><span>Unresolved alerts</span><strong>{alerts.loading ? '—' : alerts.data ? openAlerts.length : '—'}</strong><small>For {elder.name}</small></article>
        <article className="stat-card stat-card--blue"><div className="stat-card__icon"><HeartPulse size={19} /></div><span>Medication schedules</span><strong>{medications.loading ? '—' : medications.data?.length ?? '—'}</strong><small>Schedules returned by the backend</small></article>
      </div>

      <div className="overview-columns">
        <section className="panel panel--large"><div className="panel-heading"><div><p className="eyebrow">LATEST ENTRY</p><h2>Daily routine</h2></div><span className="panel-heading__icon"><CalendarDays size={19} /></span></div>
          {logs.loading && <LoadingState label="Loading daily logs…" />}{logs.error && <ErrorState message={logs.error} />}
          {!logs.loading && !logs.error && !latestLog && <EmptyState title="No daily logs yet" detail="Once a log is submitted, its routine details will appear here." />}
          {latestLog && <><div className="latest-date">{formatDate(latestLog.logDate)}</div><div className="routine-grid"><div><span>Wake time</span><strong>{formatTime(latestLog.wakeTime)}</strong></div><div><span>Bedtime</span><strong>{formatTime(latestLog.sleepTime)}</strong></div><div><span>Activities recorded</span><strong>{latestLog.activityCount}</strong></div><div><span>Outgoing calls</span><strong>{latestLog.outgoingCallsCount}</strong></div></div></>}
        </section>
        <section className="panel"><div className="panel-heading"><div><p className="eyebrow">NEEDS A LOOK</p><h2>Alert overview</h2></div><span className="panel-heading__icon panel-heading__icon--warm"><ShieldCheck size={19} /></span></div>
          {alerts.loading && <LoadingState label="Loading alerts…" />}{alerts.error && <ErrorState message={alerts.error} />}
          {!alerts.loading && !alerts.error && openAlerts.length === 0 && <div className="clear-state"><CheckCircle2 size={22} /><div><strong>No unresolved alerts</strong><p>The backend has no open alerts for this profile.</p></div></div>}
          {openAlerts.slice(0, 3).map((alert) => <div className="mini-alert" key={alert.id}><span className={`severity-dot severity-dot--${alert.severity.toLowerCase()}`} /><div><strong>{alert.severity.replace('_', ' ')}</strong><p>{alert.explanation || 'No explanation provided.'}</p></div></div>)}
          <Link className="button button--soft button--full" to="/app/alerts">Review alerts <ArrowRight size={16} /></Link>
        </section>
      </div>
      <div className="privacy-note"><ShieldCheck size={17} /><span>This dashboard shows information returned by your backend. It is for wellbeing tracking and is not a medical assessment.</span></div>
      {medications.error && <div className="inline-error"><ErrorState message={`Medication schedules could not be loaded. ${medications.error}`} /></div>}
    </>}
  </>;
}
