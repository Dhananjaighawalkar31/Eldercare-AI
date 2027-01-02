import { AlertCircle, LoaderCircle } from 'lucide-react';

export function LoadingState({ label = 'Loading from your backend…' }: { label?: string }) {
  return <p className="feedback feedback--loading"><LoaderCircle size={18} aria-hidden="true" />{label}</p>;
}

export function ErrorState({ message }: { message: string }) {
  return <div className="feedback feedback--error" role="alert"><AlertCircle size={18} aria-hidden="true" /><span>{message}</span></div>;
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="empty-state"><span className="empty-state__mark" aria-hidden="true">+</span><h3>{title}</h3><p>{detail}</p></div>;
}

export function PageHeading({ eyebrow, title, detail }: { eyebrow: string; title: string; detail: string }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-heading__detail">{detail}</p></div></div>;
}
