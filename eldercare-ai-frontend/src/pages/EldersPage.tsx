import { useState, type FormEvent } from 'react';
import { Plus, UserRoundPlus } from 'lucide-react';
import { ErrorState, EmptyState, PageHeading } from '../components/Feedback';
import { createElder } from '../services/api';
import type { CreateElderRequest, Elder } from '../types/api';
import { apiTimeValue, formatDate, formatTime, initials } from '../utils/format';

interface EldersPageProps {
  elders: Elder[];
  onCreated: (elder: Elder) => void;
}

export default function EldersPage({ elders, onCreated }: EldersPageProps) {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [address, setAddress] = useState('');
  const [wakeTime, setWakeTime] = useState('');
  const [sleepTime, setSleepTime] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess('');
    const input: CreateElderRequest = {
      name: name.trim(),
      dateOfBirth: dateOfBirth || null,
      address: address.trim() || null,
      baselineWakeTime: wakeTime ? apiTimeValue(wakeTime) : null,
      baselineSleepTime: sleepTime ? apiTimeValue(sleepTime) : null,
    };
    try {
      const created = await createElder(input);
      onCreated(created);
      setSuccess(`${created.name} was added and selected.`);
      setName(''); setDateOfBirth(''); setAddress(''); setWakeTime(''); setSleepTime('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The elder could not be created.');
    } finally {
      setSaving(false);
    }
  }

  return <>
    <PageHeading eyebrow="PEOPLE IN YOUR CARE" title="Elder profiles" detail="Create a profile with the baseline details your backend supports." />
    <div className="two-column-layout">
      <section className="panel form-panel"><div className="panel-heading"><div><p className="eyebrow">NEW PROFILE</p><h2>Add an elder</h2></div><span className="panel-heading__icon"><UserRoundPlus size={19} /></span></div>
        <form className="form-stack" onSubmit={handleSubmit}>
          <label>Full name <span className="required">*</span><input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required maxLength={255} placeholder="Enter their name" /></label>
          <label>Date of birth<input type="date" value={dateOfBirth} onChange={(event) => setDateOfBirth(event.target.value)} /></label>
          <label>Address<input value={address} onChange={(event) => setAddress(event.target.value)} maxLength={500} placeholder="City or address (optional)" /></label>
          <div className="form-row"><label>Usual wake time<input type="time" value={wakeTime} onChange={(event) => setWakeTime(event.target.value)} /></label><label>Usual bedtime<input type="time" value={sleepTime} onChange={(event) => setSleepTime(event.target.value)} /></label></div>
          {error && <ErrorState message={error} />}{success && <p className="success-message" role="status">{success}</p>}
          <button className="button button--primary" type="submit" disabled={saving}><Plus size={17} />{saving ? 'Saving profile…' : 'Create elder profile'}</button>
        </form>
      </section>
      <section className="panel"><div className="panel-heading"><div><p className="eyebrow">BACKEND RECORDS</p><h2>Profiles</h2></div><span className="count-pill">{elders.length}</span></div>
        {elders.length === 0 ? <EmptyState title="No elder profiles" detail="Create a profile to connect the rest of the care workspace." /> : <div className="profile-list">{elders.map((elder) => <article className="profile-row" key={elder.id}><span className="avatar">{initials(elder.name)}</span><div className="profile-row__main"><strong>{elder.name}</strong><span>{elder.dateOfBirth ? `Born ${formatDate(elder.dateOfBirth)}` : elder.address || 'Profile details'}</span></div><div className="profile-row__meta"><span>Wake {formatTime(elder.baselineWakeTime)}</span><span>Bed {formatTime(elder.baselineSleepTime)}</span></div></article>)}</div>}
        <p className="panel-footnote">The current API supports creating and viewing profiles. Editing and deleting profiles are not available.</p>
      </section>
    </div>
  </>;
}
