import type { Metadata } from 'next';
import { ArrowLeft, Orbit, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Echo’s Folly privacy policy | Orbital Scar Studios',
  description: 'How the Android edition of Echo’s Folly handles saved games, settings and support requests.',
  alternates: { canonical: '/privacy/echos-folly' },
};

export default function EchosFollyPrivacyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="brand-lockup" href="/" aria-label="Orbital Scar Studios, home">
          <span className="brand-orbit" aria-hidden="true"><Orbit /></span>
          <span><strong>Orbital Scar</strong><small>Studios</small></span>
        </a>
        <a className="legal-back" href="/privacy">
          <ArrowLeft aria-hidden="true" /> All privacy information
        </a>
      </header>

      <article className="legal-card game-privacy-card">
        <p className="section-index">Orbital Scar Studios / Android</p>
        <ShieldCheck aria-hidden="true" />
        <h1>Echo’s Folly privacy policy</h1>
        <p className="legal-intro">This policy applies to the Android edition of Echo’s Folly from Orbital Scar Studios.</p>
        <dl className="policy-facts" aria-label="Application details">
          <div><dt>Game</dt><dd>Echo’s Folly</dd></div>
          <div><dt>Version</dt><dd>0.86.0 (86)</dd></div>
          <div><dt>Android package</dt><dd style={{overflowWrap:'anywhere'}}>com.orbitalscar.echosfolly</dd></div>
        </dl>
        <div className="legal-grid">
          <section>
            <h2>Playing offline</h2>
            <p>{"The Android game runs on your device without an account. It has no ads, tracking tools or analytics SDKs. It does not request internet access or send your game data to Orbital Scar Studios. We do not sell your personal data."}</p>
          </section>
          <section>
            <h2>Progress and settings</h2>
            <p>{"Campaign choices, records, settings and a backup of your previous save after an import stay in local app storage. They remain until replaced or removed. Clear app storage in Android settings or uninstall the app to remove this local data."}</p>
          </section>
          <section>
            <h2>Files you choose</h2>
            <p>{"The optional Save vault lets you import or export a campaign file using the Android document picker. You control the destination. A cloud storage provider you choose may handle that file under its own privacy policy. Exported copies remain until you delete them separately."}</p>
          </section>
          <section>
            <h2>Feedback and support</h2>
            <p>{"Google Play handles installation, store feedback and any platform diagnostics under Google's own policies. If you email us, we receive your address, message and any attachments. We use these to respond and investigate issues. We retain that correspondence only as needed for support and applicable obligations."}</p>
            <p>{"Contact Orbital Scar Studios at hello@orbitalscar.com for privacy questions or to ask us to delete support correspondence."}</p>
          </section>
        </div>
        <div className="legal-contact">
          <span>Privacy questions and deletion requests</span>
          <a href="mailto:hello@orbitalscar.com">hello@orbitalscar.com</a>
        </div>
        <p className="legal-updated">29 December 2026</p>
      </article>
    </main>
  );
}
