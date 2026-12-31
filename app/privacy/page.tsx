import type { Metadata } from 'next';
import { ArrowLeft, Orbit, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy — Orbital Scar Studios',
  description: 'How Orbital Scar Studios handles information shared through this website.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="brand-lockup" href="/" aria-label="Orbital Scar Studios, home">
          <span className="brand-orbit" aria-hidden="true">
            <Orbit />
          </span>
          <span>
            <strong>Orbital Scar</strong>
            <small>Studios</small>
          </span>
        </a>
        <a className="legal-back" href="/">
          <ArrowLeft aria-hidden="true" /> Back to the studio
        </a>
      </header>

      <article className="legal-card">
        <p className="section-index">Privacy / Plain language</p>
        <ShieldCheck aria-hidden="true" />
        <h1>Your inbox stays yours.</h1>
        <p className="legal-intro">
          Orbital Scar Studios collects only the information needed to send studio
          transmissions and answer messages. We do not sell personal information or use
          the mailing list for third-party advertising.
        </p>

        <div className="legal-grid">
          <section>
            <h2>What we collect</h2>
            <p>
              When you join the signal, we collect your email address, confirmation
              status, and the technical delivery information needed to operate the list.
            </p>
          </section>
          <section>
            <h2>Why we use it</h2>
            <p>
              We use your address only for occasional Orbital Scar Studios news and
              announcements. You must confirm your subscription before receiving them.
            </p>
          </section>
          <section>
            <h2>Who processes it</h2>
            <p>
              Buttondown provides the mailing-list service and processes subscriber data
              on our behalf. Its confirmation and unsubscribe tools protect your choices.
            </p>
          </section>
          <section>
            <h2>Your choices</h2>
            <p>
              Every transmission includes an unsubscribe link. You can also ask us to
              access, correct, or delete your information at any time.
            </p>
          </section>
        </div>

        <div className="legal-contact">
          <span>Privacy questions or deletion requests</span>
          <a href="mailto:hello@orbitalscar.com">hello@orbitalscar.com</a>
        </div>
        <a className="policy-route-link" href="/privacy/fungi-forest">
          Fungi Forest privacy policy <span aria-hidden="true">→</span>
        </a>
        <a className="policy-route-link" href="/privacy/pulsebloom">
          PulseBloom privacy policy <span aria-hidden="true">→</span>
        </a>
        <a className="policy-route-link" href="/privacy/anti-tune">
          Anti-Tune privacy policy <span aria-hidden="true">→</span>
        </a>
        <a className="policy-route-link" href="/privacy/echos-folly">Echo’s Folly privacy policy</a>
        <a className="policy-route-link" href="https://fact-or-fly.web.app/privacy">Fact or Fly privacy policy</a>
        <a className="policy-route-link" href="https://fact-or-fly.web.app/delete-account">Request Fact or Fly account deletion</a>
        <a className="policy-route-link" href="/terms">App Terms of Service <span aria-hidden="true">→</span></a>
        <p className="legal-updated">Last updated 29 December 2026</p>
      </article>
    </main>
  );
}
