import type { Metadata } from 'next';
import { ArrowLeft, MailCheck, Orbit } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Check your inbox — Orbital Scar Studios',
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignalPendingPage() {
  return (
    <main className="status-page">
      <a className="brand-lockup status-brand" href="/" aria-label="Orbital Scar Studios, home">
        <span className="brand-orbit" aria-hidden="true">
          <Orbit />
        </span>
        <span>
          <strong>Orbital Scar</strong>
          <small>Studios</small>
        </span>
      </a>
      <section className="status-card">
        <span className="status-icon" aria-hidden="true">
          <MailCheck />
        </span>
        <p className="signal-kicker">Transmission pending</p>
        <h1>Check your inbox to confirm the signal.</h1>
        <p>
          One quick confirmation keeps the channel clear. If it does not arrive, check
          your spam folder before trying again.
        </p>
        <a className="legal-back" href="/">
          <ArrowLeft aria-hidden="true" /> Return to the studio
        </a>
      </section>
    </main>
  );
}
