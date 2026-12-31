import type { Metadata } from 'next';
import { ArrowLeft, AudioLines, Orbit } from 'lucide-react';

export const metadata: Metadata = {
  title: 'PulseBloom Privacy Policy - Orbital Scar Studios',
  description: 'Privacy policy for the Android music visualizer PulseBloom by Orbital Scar Studios.',
  alternates: { canonical: '/privacy/pulsebloom' },
};

export default function PulseBloomPrivacyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="brand-lockup" href="/" aria-label="Orbital Scar Studios, home">
          <span className="brand-orbit" aria-hidden="true"><Orbit /></span>
          <span><strong>Orbital Scar</strong><small>Studios</small></span>
        </a>
        <a className="legal-back" href="/privacy"><ArrowLeft aria-hidden="true" /> All privacy information</a>
      </header>
      <article className="legal-card game-privacy-card">
        <p className="section-index">PulseBloom / Privacy policy</p>
        <AudioLines aria-hidden="true" />
        <h1>PulseBloom Privacy Policy</h1>
        <dl className="policy-facts" aria-label="Application details">
          <div><dt>App</dt><dd>PulseBloom for Android</dd></div>
          <div><dt>Version</dt><dd>0.1.17 (code 27)</dd></div>
          <div><dt>Android package</dt><dd>nz.co.pulsebloom</dd></div>
          <div><dt>Publisher</dt><dd>Orbital Scar Studios</dd></div>
        </dl>
        <p>{"PulseBloom is an Android music visualizer intended for all ages, including children."}</p>
        <div className="legal-grid">
          <section>
            <h2>{"Audio and permissions"}</h2>
            <p>{"Microphone listening uses Android's microphone permission. Device listening uses Android's capture approval and works with compatible playback apps. Experimental Output mix obtains temporary waveform and spectrum information through Android's output visualizer. Android requires microphone permission for this option, but PulseBloom does not open a microphone recorder for Output mix."}</p>
            <p>{"PulseBloom analyzes audio temporarily on your device. It does not save audio recordings, capture screen images or upload captured audio. The included Demo song plays locally. Disconnect stops PulseBloom's listening connection, not music playing in another app. Capture uses an Android foreground service where required."}</p>
          </section>
          <section>
            <h2>Soundprint and saved images</h2>
            <p>Soundprint turns a moment from the visualizer into a landscape. You can also choose an audio file with the Android file picker and select a section of up to 30 seconds. PulseBloom analyzes the sound on your device. It does not upload the audio or keep a copy of the file.</p>
            <p>When you tap Save, PulseBloom saves a PNG image in <strong>Pictures/PulseBloom</strong>. The image contains no audio, source filename or file path. PulseBloom does not upload the image.</p>
            <p>Saved images remain on your device even if you uninstall PulseBloom. You can delete them in your gallery or file manager. If you use a photo backup service, it may copy the images according to your settings.</p>
          </section>
          <section>
            <h2>{"Purchases and security"}</h2>
            <p>{"PulseBloom has no ads and does not require a PulseBloom account. Premium is an optional one-time purchase through Google Play. The optional trial does not charge automatically or start a subscription. Google Play handles checkout and payment data."}</p>
            <p>{"Purchase verification, Restore and automatic reconciliation of completed purchases use a Play purchase token, request identifier and security attestation. These are sent over HTTPS to our Google-hosted verification service. We keep token-derived purchase-status records to support continuing ownership and reconciliation."}</p>
            <p>{"That verification request does not include captured audio, screenshots, song metadata, payment-card information or your Google-account email."}</p>
            <p>{"Firebase App Check and Play Integrity process app, device and integrity information to protect verification. Security initialization can happen when PulseBloom opens or resumes, including before Buy is pressed. Switching purchase processing off does not necessarily stop SDK security processing or attempted verification requests."}</p>
            <p>{"We use this information for purchase functionality, security and technical fault investigation. We do not use it for targeted advertising or tracking people across apps. An inconclusive verification result does not create a new confirmed purchase; previously verified access may be retained until an authoritative result is available."}</p>
          </section>
          <section>
            <h2>{"Information on your device"}</h2>
            <p>{"The device stores visual preferences, trial settings, parental-lock settings and verified purchase information. Eligible visual preferences may be backed up by Android. Purchase-token, trial and parental-lock caches are excluded from Android backup and device transfer."}</p>
            <p>{"Clearing app data or uninstalling removes local app data. It does not refund a purchase or automatically erase Google or server records. The optional parental lock uses Android device credentials; it is not age verification or proof of guardianship or parental consent."}</p>
          </section>
          <section>
            <h2>{"Support and privacy requests"}</h2>
            <p>{"Feedback opens an editable message in your chosen email app. PulseBloom does not send it automatically. If you email us, we receive your sender address, message and information or attachments you choose to include. You can remove the app version before sending. PulseBloom does not fill in your phone manufacturer, model or Android version. The draft asks a parent or guardian to contact support for a child and warns against including a child's personal details, purchase tokens or passwords."}</p>
            <p>{"Contact OrbitalScarStudios@gmail.com to request access to or deletion of relevant personal information. A parent or guardian should handle a child's request. Do not email raw purchase tokens, App Check tokens, passwords or payment-card data."}</p>
            <p>{"We may need proportionate private information to verify authority and identify the relevant record. We do not identify a purchase-ledger record from an email address alone. If we cannot uniquely identify a record, we explain the limitation rather than guess or claim deletion succeeded. You do not need another purchase or a PulseBloom account to contact us."}</p>
            <p>{"Deleting our verification record does not refund or cancel a Play purchase. Restore or later automatic reconciliation may recreate purchase metadata. Google handles its own account and payment records separately."}</p>
          </section>
          <section>
            <h2>{"Retention"}</h2>
            <p>{"We retain purchase records while supporting lifetime unlocks and review their continued necessity annually. The purchase ledger has no automatic expiry."}</p>
            <p>{"Ordinary closed adult or guardian support correspondence is deleted 12 months after closure. Appropriate privacy requests may require earlier handling of their own correspondence."}</p>
            <p>{"If we identify a direct child contact, we avoid requesting further child information and direct the child to a parent or guardian. Where the limited one-time-response conditions apply, we promptly remove the contact information after replying. Ongoing requests are handled with a verified adult. We do not treat this as permission to retain or reuse additional personal information supplied by a child."}</p>
            <p>{"Purchase-notification messages have seven-day retention. The configured default operational logs have 30-day retention; required Google Cloud audit logs have 400-day retention. Google may retain separate security/service records under its own policies. These systems do not share one universal deletion deadline."}</p>
            <p>{"We do not intentionally log raw purchase or security-attestation tokens in application logs."}</p>
          </section>
          <section style={{ gridColumn: '1 / -1' }}>
            <h2>{"Service providers and changes"}</h2>
            <p>{"We use Google Play, Firebase and Google Cloud for purchase, security and hosting. Your chosen email provider handles support delivery under its own terms. Our app-controlled remote verification uses HTTPS; that is not a promise of end-to-end encryption for ordinary email."}</p>
            <p>{"We will update this policy when actual data practices change. Privacy questions and requests: OrbitalScarStudios@gmail.com."}</p>
          </section>
        </div>
        <div className="legal-contact">
          <span>Privacy questions and deletion requests</span>
          <a href="mailto:OrbitalScarStudios@gmail.com">OrbitalScarStudios@gmail.com</a>
        </div>
        <p className="legal-updated">Effective 18 October 2026 · Last updated 27 December 2026</p>
      </article>
    </main>
  );
}
