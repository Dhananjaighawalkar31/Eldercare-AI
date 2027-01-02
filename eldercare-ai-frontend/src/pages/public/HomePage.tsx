import { ArrowDown, ArrowRight, BellRing, BookOpenCheck, Check, ClipboardList, HeartHandshake, LockKeyhole, Pill, ShieldCheck, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { icon: ClipboardList, title: 'A record of the day', copy: 'Keep daily routine details together, including activity, sleep and outgoing calls that your care team records.' },
  { icon: Pill, title: 'Medication schedules', copy: 'View the medication schedules recorded for an elder and include a check-in with a daily log.' },
  { icon: BellRing, title: 'Backend-generated alerts', copy: 'Review alerts created by the backend rules and its AI-supported explanations for a selected elder.' },
];

const steps = [
  { number: '01', title: 'Set up a care profile', copy: 'Add an elder profile and baseline routine details supported by the service.' },
  { number: '02', title: 'Record routine updates', copy: 'Caregivers can add daily log details and medication check-ins to the workspace.' },
  { number: '03', title: 'Review what the system records', copy: 'See backend-generated alerts and acknowledge them in the caregiver workspace.' },
];

export default function HomePage() {
  return <>
    <section className="hero-section">
      <div className="hero-section__inner">
        <div className="hero-copy">
          <div className="eyebrow-pill"><span className="eyebrow-pill__dot" /> A calmer way to keep the care team in view</div>
          <h1>Care feels closer when everyone can <em>see the day.</em></h1>
          <p className="hero-copy__lead">Kindred Care helps family caregivers keep routine records, medication schedules, daily logs and wellbeing alerts together in one clear workspace.</p>
          <div className="hero-actions"><Link to="/register" className="button button--primary button--hero">Explore account access <ArrowRight size={17} /></Link><a href="#how-it-works" className="hero-secondary"><span><ArrowDown size={16} /></span> See how it works</a></div>
          <div className="hero-reassurance"><ShieldCheck size={17} /><span>Built for routine visibility and caregiver coordination</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a caregiver reviewing routine notes with an older adult" role="img">
          <div className="hero-art__sun" /><div className="hero-art__plant hero-art__plant--left"><i /><i /><i /><b /></div><div className="hero-art__plant hero-art__plant--right"><i /><i /><i /><b /></div>
          <div className="hero-art__window"><div /><div /></div>
          <div className="hero-art__people"><div className="person person--older"><span className="person__head" /><span className="person__body" /><span className="person__arm" /></div><div className="person person--caregiver"><span className="person__head" /><span className="person__body" /><span className="person__arm" /></div><div className="hero-art__table" /></div>
          <div className="routine-note"><span className="routine-note__icon"><Check size={15} /></span><span><strong>Daily routine recorded</strong><small>Shared with the care team</small></span></div>
          <div className="hero-art__caption"><HeartHandshake size={17} /> A clearer picture, together</div>
        </div>
      </div>
      <div className="hero-wave" />
    </section>

    <section className="trust-strip" aria-label="Service summary"><div><BookOpenCheck size={18} /><span>Keep routine notes together</span></div><div><UsersRound size={18} /><span>Support a family care team</span></div><div><LockKeyhole size={18} /><span>See what the current service supports</span></div></section>

    <section className="public-section how-section" id="how-it-works">
      <div className="section-intro"><p className="eyebrow">HOW KINDRED CARE WORKS</p><h2>Simple records. A more connected care team.</h2><p>Start with information your family can record and review what the backend returns. The service does not make medical decisions.</p></div>
      <div className="steps-grid">{steps.map(({ number, title, copy }) => <article className="step-card" key={number}><span className="step-card__number">{number}</span><div className="step-card__line" /><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="public-section features-section" id="features">
      <div className="features-heading"><div className="section-intro section-intro--left"><p className="eyebrow">A SHARED VIEW OF ROUTINES</p><h2>Keep the everyday details in one place.</h2><p>The current caregiver workspace connects these records to your existing Spring Boot backend.</p></div><Link to="/login" className="text-link">Visit the workspace <ArrowRight size={16} /></Link></div>
      <div className="feature-grid">{features.map(({ icon: Icon, title, copy }) => <article className="feature-card" key={title}><span className="feature-card__icon"><Icon size={22} /></span><h3>{title}</h3><p>{copy}</p><span className="feature-card__arrow"><ArrowRight size={17} /></span></article>)}</div>
      <div className="feature-note"><ShieldCheck size={19} /><p><strong>Clear about what the system does.</strong> Alerts are generated by the existing backend. AI may support alert explanations; a caregiver should review them. This service is not a medical assessment.</p></div>
    </section>

    <section className="public-section family-section">
      <div className="family-visual"><span className="family-visual__ring family-visual__ring--one" /><span className="family-visual__ring family-visual__ring--two" /><span className="family-visual__icon family-visual__icon--one"><ClipboardList size={20} /></span><span className="family-visual__icon family-visual__icon--two"><UsersRound size={20} /></span><span className="family-visual__icon family-visual__icon--three"><BellRing size={19} /></span><span className="family-visual__center"><HeartHandshake size={38} /></span></div>
      <div className="family-copy"><p className="eyebrow">FOR THE PEOPLE WHO SHOW UP</p><h2>Care is a team effort. Keep the notes close.</h2><p>Whether you are checking in from the next room or coordinating with family from farther away, a shared record can make the routine easier to review.</p><Link to="/register" className="button button--outline">See account options <ArrowRight size={16} /></Link></div>
    </section>

    <section className="questions-section" id="questions"><div className="questions-inner"><div><p className="eyebrow">GOOD TO KNOW</p><h2>Questions, answered simply.</h2><p className="questions-lead">A clear picture of what this software can and cannot do.</p></div><div className="faq-list">
      <details><summary>Is Kindred Care a medical service?</summary><p>No. It is a routine-recording and wellbeing-monitoring software project. It does not diagnose or treat conditions and does not replace professional care or emergency services.</p></details>
      <details><summary>Does it send real text messages or email alerts?</summary><p>The current backend simulates notifications in its application logs. This website does not claim that a real text or email was delivered.</p></details>
      <details><summary>Can I create an account today?</summary><p>The frontend has account screens, but the current backend does not provide login or registration endpoints. Submitting those forms will explain that account access is not connected yet.</p></details>
      <details><summary>Where does my data go?</summary><p>The caregiver workspace sends requests to the configured Elder Care AI backend. Do not enter sensitive real-world information until proper backend authentication, authorization and deployment protections are in place.</p></details>
    </div></div></section>

    <section className="closing-cta"><div><p className="eyebrow eyebrow--light">A CLEARER VIEW, TOGETHER</p><h2>Bring the routine into view.</h2><p>Explore the caregiver workspace and see how records move through the current service.</p></div><Link to="/login" className="button button--white">Open workspace information <ArrowRight size={16} /></Link></section>
  </>;
}
