import { useCallback, useState, type FormEvent } from 'react';
import { Clock3, Pill, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState, PageHeading } from '../components/Feedback';
import { useApiResource } from '../hooks/useApiResource';
import { createMedication, getMedications } from '../services/api';
import type { CreateMedicationRequest, MedicationSchedule } from '../types/api';
import { apiTimeValue, formatTime } from '../utils/format';

export default function MedicationsPage({ elderId }: { elderId: number | null }) {
  const loadMedications = useCallback(() => elderId ? getMedications(elderId) : Promise.resolve<MedicationSchedule[]>([]), [elderId]);
  const medications = useApiResource(loadMedications, elderId !== null);
  const [name, setName] = useState('');
  const [time, setTime] = useState('');
  const [dosage, setDosage] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!elderId) return;
    setSaving(true); setError(null); setNotice('');
    const input: CreateMedicationRequest = { medicationName: name.trim(), scheduledTime: apiTimeValue(time), dosage: dosage.trim() };
    try {
      await createMedication(elderId, input);
      medications.reload();
      setNotice('Medication schedule added.');
      setName(''); setTime(''); setDosage('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The medication schedule could not be created.');
    } finally { setSaving(false); }
  }

  return <>
    <PageHeading eyebrow="ROUTINE SUPPORT" title="Medication schedules" detail="View and add schedules for the elder selected in the top bar." />
    {!elderId ? <section className="panel"><EmptyState title="Select an elder first" detail="Choose an elder profile from the top bar before managing medication schedules." /><Link className="button button--primary" to="/app/elders">Go to elder profiles</Link></section> : <div className="two-column-layout">
      <section className="panel form-panel"><div className="panel-heading"><div><p className="eyebrow">NEW SCHEDULE</p><h2>Add medication</h2></div><span className="panel-heading__icon"><Pill size={19} /></span></div>
        <form className="form-stack" onSubmit={handleSubmit}><label>Medication name <span className="required">*</span><input value={name} onChange={(event) => setName(event.target.value)} required maxLength={255} /></label><div className="form-row"><label>Scheduled time <span className="required">*</span><input type="time" value={time} onChange={(event) => setTime(event.target.value)} required /></label><label>Dosage <span className="required">*</span><input value={dosage} onChange={(event) => setDosage(event.target.value)} required maxLength={100} placeholder="As recorded by care team" /></label></div>
          {error && <ErrorState message={error} />}{notice && <p className="success-message" role="status">{notice}</p>}<button className="button button--primary" type="submit" disabled={saving}><Plus size={17} />{saving ? 'Saving schedule…' : 'Add schedule'}</button>
        </form>
      </section>
      <section className="panel"><div className="panel-heading"><div><p className="eyebrow">BACKEND RECORDS</p><h2>Scheduled medications</h2></div><span className="count-pill">{medications.data?.length ?? 0}</span></div>
        {medications.loading && <LoadingState label="Loading medication schedules…" />}{medications.error && <ErrorState message={medications.error} />}
        {!medications.loading && !medications.error && medications.data?.length === 0 && <EmptyState title="No schedules recorded" detail="Add a schedule to include it in daily medication check-ins." />}
        {medications.data && medications.data.length > 0 && <div className="medication-list">{medications.data.map((medication) => <article className="medication-row" key={medication.id}><span className="medication-row__icon"><Pill size={18} /></span><div><strong>{medication.medicationName}</strong><span>{medication.dosage}</span></div><span className="time-chip"><Clock3 size={15} />{formatTime(medication.scheduledTime)}</span></article>)}</div>}
        <p className="panel-footnote">Schedules are records only. Follow the care team's instructions for medication decisions.</p>
      </section>
    </div>}
  </>;
}
