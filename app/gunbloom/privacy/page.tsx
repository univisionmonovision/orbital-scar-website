import type { Metadata } from 'next';
import { Orbit, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Gunbloom privacy policy · Orbital Scar Studios',
  description: 'How Gunbloom keeps progress on your Android device, how to delete a save and where to ask privacy questions.',
  alternates: { canonical: '/gunbloom/privacy' },
  robots: { index: false, follow: true },
};

const textStyle = { fontSize: '1rem', color: '#bac8d4' };

export default function GunbloomPrivacyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="brand-lockup" href="/" aria-label="Orbital Scar Studios, home">
          <span className="brand-orbit" aria-hidden="true"><Orbit /></span>
          <span><strong>Orbital Scar</strong><small>Studios</small></span>
        </a>
        <a className="legal-back" href="/privacy">Studio privacy</a>
      </header>

      <article className="legal-card game-privacy-card" style={{ overflowWrap: 'anywhere' }}>
        <p className="section-index" style={{ fontSize: '0.875rem' }}>Gunbloom / Android</p>
        <ShieldCheck aria-hidden="true" />
        <h1>Gunbloom privacy policy</h1>
        <p className="legal-updated" style={{ fontSize: '0.875rem', color: '#a7bacb' }}>Effective 30 December 2026 · Android</p>
        <p className="legal-intro">Gunbloom is an offline single-player game. The game does not access, collect, transmit, sell or share personal or sensitive information. It has no accounts, ads, payments or analytics tools. The Android app requests no internet permission.</p>
        <p style={textStyle}>This policy covers Gunbloom by Orbital Scar Studios (<code>com.orbitalscar.gunbloom</code>) and its standalone preview (<code>com.orbitalscar.gunbloom.direct</code>).</p>

        <div className="legal-grid">
          <section>
            <h2>What stays on the device</h2>
            <p style={textStyle}>The game stores your progress, discoveries, unlocked items, equipment and settings in private app storage. It uses them to continue your progress between sessions. The preview and Play versions have separate saves. App backups are disabled. Orbital Scar Studios cannot retrieve your save remotely.</p>
          </section>
          <section>
            <h2>Keeping or deleting a save</h2>
            <p style={textStyle}>The save stays on your device until you clear the app’s storage or uninstall it. To delete the save, open Android Settings, find Gunbloom under Apps, open Storage and clear the app data. This permanently removes local progress.</p>
          </section>
          <section>
            <h2>Testing and feedback</h2>
            <p style={textStyle}>Google Play and any testing service you use operate separately under their own policies. They may process installation, test participation or diagnostic information. The game does not send them your save. Feedback you choose to submit through a testing service can be seen by the developer through that service. Please avoid personal details and use the service’s controls to manage your submissions.</p>
          </section>
          <section>
            <h2>Privacy questions</h2>
            <p style={textStyle}>For help, privacy questions or deletion requests, email Orbital Scar Studios at <a style={{ color: '#a9d8f2' }} href="mailto:OrbitalScarStudios@gmail.com">OrbitalScarStudios@gmail.com</a>. If you email us, we receive your address and the message you send so we can respond. The game cannot send email on your behalf.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
