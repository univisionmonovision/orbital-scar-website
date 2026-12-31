import type { Metadata } from 'next';
import { ArrowLeft, Orbit, Radio } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Signal confirmed — Orbital Scar Studios',
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignalConfirmedPage() {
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
        <span className="status-icon status-icon-live" aria-hidden="true">
          <Radio />
        </span>
        <p className="signal-kicker">Signal confirmed</p>
        <h1>You are in orbit.</h1>
        <p>
          We will only transmit when there is something worth sharing—careful updates,
          meaningful milestones, and no premature reveals.
        </p>
        <a className="legal-back" href="/">
          <ArrowLeft aria-hidden="true" /> Return to the studio
        </a>
      </section>
    </main>
  );
}
