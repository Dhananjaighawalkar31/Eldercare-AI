import { useCallback, useState, type FormEvent } from 'react';
import { Link2, Plus, UsersRound } from 'lucide-react';
import { EmptyState, ErrorState, LoadingState, PageHeading } from '../components/Feedback';
import { useApiResource } from '../hooks/useApiResource';
import { createCaregiver, getCaregivers, linkCaregiver } from '../services/api';
import type { CreateCaregiverRequest } from '../types/api';

export default function CaregiversPage({ selectedElderId }: { selectedElderId: number | null }) {
  const loadCaregivers = useCallback(() => getCaregivers(), []);
  const caregivers = useApiResource(loadCaregivers);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [priority, setPriority] = useState('1');
  const [saving, setSaving] = useState(false);
  const [linkingId, setLinkingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setError(null); setNotice('');
    const input: CreateCaregiverRequest = { name: name.trim(), relationToElder: relation.trim(), phone: phone.trim() || null, email: email.trim(), escalationPriority: Number(priority) };
    try {
      await createCaregiver(input);
      caregivers.reload();
      setNotice('Caregiver created. Use the link action beside their name to connect them to the selected elder.');
      setName(''); setRelation(''); setPhone(''); setEmail(''); setPriority('1');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The caregiver could not be created.');
    } finally { setSaving(false); }
  }

  async function handleLink(caregiverId: number, caregiverName: string) {
    if (!selectedElderId) return;
    setLinkingId(caregiverId); setError(null); setNotice('');
    try {
      await linkCaregiver(selectedElderId, caregiverId);
      setNotice(`${caregiverName} was linked to the selected elder according to the backend response.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The caregiver could not be linked.');
    } finally { setLinkingId(null); }
  }

  return <>
    <PageHeading eyebrow="THE CARE TEAM" title="Caregivers" detail="Manage caregiver records and link a caregiver to the selected elder." />
    <div className="two-column-layout">
      <section className="panel form-panel"><div className="panel-heading"><div><p className="eyebrow">NEW CAREGIVER</p><h2>Add a care team member</h2></div><span className="panel-heading__icon"><UsersRound size={19} /></span></div>
        <form className="form-stack" onSubmit={handleCreate}>
          <label>Full name <span className="required">*</span><input value={name} onChange={(event) => setName(event.target.value)} required maxLength={255} /></label>
          <label>Relationship to elder <span className="required">*</span><input value={relation} onChange={(event) => setRelation(event.target.value)} required maxLength={100} placeholder="Daughter, son, neighbor…" /></label>
          <div className="form-row"><label>Email <span className="required">*</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={255} /></label><label>Phone<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} maxLength={20} /></label></div>
          <label>Escalation priority<input type="number" min="1" step="1" value={priority} onChange={(event) => setPriority(event.target.value)} required /><small className="field-hint">The backend uses priority to order caregiver notifications. Lower numbers are earlier.</small></label>
          {error && <ErrorState message={error} />}{notice && <p className="success-message" role="status">{notice}</p>}
          <button className="button button--primary" type="submit" disabled={saving}><Plus size={17} />{saving ? 'Saving caregiver…' : 'Create caregiver'}</button>
        </form>
      </section>
      <section className="panel"><div className="panel-heading"><div><p className="eyebrow">SAVED RECORDS</p><h2>Caregivers</h2></div><span className="count-pill">{caregivers.data?.length ?? 0}</span></div>
        {caregivers.loading && <LoadingState label="Loading caregivers…" />}{caregivers.error && <ErrorState message={caregivers.error} />}
        {!caregivers.loading && !caregivers.error && caregivers.data?.length === 0 && <EmptyState title="No caregivers yet" detail="Add a caregiver record to make it available for linking." />}
        {caregivers.data && caregivers.data.length > 0 && <div className="caregiver-list">{caregivers.data.map((caregiver) => <article className="caregiver-row" key={caregiver.id}><div className="caregiver-row__details"><span className="avatar avatar--small">{caregiver.name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]?.toUpperCase()).join('')}</span><div><strong>{caregiver.name}</strong><span>{caregiver.relationToElder} · Priority {caregiver.escalationPriority ?? '—'}</span><span>{caregiver.email}{caregiver.phone ? ` · ${caregiver.phone}` : ''}</span></div></div><button className="button button--outline button--small" onClick={() => void handleLink(caregiver.id, caregiver.name)} disabled={!selectedElderId || linkingId !== null} title={selectedElderId ? 'Link to selected elder' : 'Select an elder first'}><Link2 size={15} />{linkingId === caregiver.id ? 'Linking…' : 'Link'}</button></article>)}</div>}
        <p className="panel-footnote">The backend does not provide an endpoint to read existing elder-caregiver links, so this list shows caregiver records only.</p>
      </section>
    </div>
  </>;
}
