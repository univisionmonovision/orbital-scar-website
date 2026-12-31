import type { Metadata } from 'next';
import { ArrowLeft, Mic, Orbit } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Anti-Tune Privacy Policy - Orbital Scar Studios',
  description: 'Privacy policy for Anti-Tune by Orbital Scar Studios.',
  alternates: { canonical: '/privacy/anti-tune' },
};

export default function AntiTunePrivacyPage() {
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
        <p className="section-index">Anti-Tune / Privacy policy</p>
        <Mic aria-hidden="true" />
        <h1>Anti-Tune Privacy Policy</h1>
        <p className="legal-updated">Effective 22 December 2026</p>
        <p>{"Anti-Tune is published by Orbital Scar Studios, operated by Christopher John Michl in New Zealand."}</p>
        <p>{"For privacy questions or support, contact OrbitalScarStudios@gmail.com."}</p>
        <div className="legal-grid">
          <section>
            <h2>{"Recording and voice processing"}</h2>
            <p>{"Anti-Tune records when you deliberately start recording and grant microphone permission. The microphone also supplies the input-level display during recording. Leaving the app’s foreground stops or cancels capture."}</p>
            <p>{"Recording, voice effects and mixing happen on your device. The app does not automatically upload recordings, mixes or lyrics to Orbital Scar Studios."}</p>
            <p>{"Completed original takes, saved words, favourite and recent effects, and settings are stored locally. Applying a filter preserves your original recording."}</p>
          </section>
          <section>
            <h2>{"Files, saving and sharing"}</h2>
            <p>{"On versions that support imports, you can select backing audio or lyrics using Android's file picker. Anti-Tune keeps an app-local copy. Deleting that copy does not delete the original. If you select a file from a cloud provider, that provider handles access under its own privacy policy."}</p>
            <p>{"Save writes the selected audio version to a location or provider you choose."}</p>
            <p>{"Share creates a temporary private audio file and grants the receiving app temporary access through Android’s share chooser. You choose whether to send anything. Returning from the chooser does not establish that a file was sent or delivered. Receiving apps may rename files, retain copies or reject unsupported formats."}</p>
            <p>{"Exported files and copies held by cloud providers or recipients follow their own practices. Orbital Scar Studios cannot remotely retrieve or delete your local takes or those external copies."}</p>
          </section>
          <section>
            <h2>Optional backing pack</h2>
            <p>{"On versions that offer the optional backing pack, Google Play Asset Delivery uses device information and app version to deliver the right pack and keep it available across updates. Google says it encrypts this information and deletes it after a fixed retention period. Voice-only recording and effects do not require the pack."}</p>
          </section>
          <section>
            <h2>Premium Filter Pack purchases and Restore</h2>
            <p>{"Google Play handles payment and keeps the purchase record. To confirm ownership when you buy or restore the Premium Filter Pack, Anti-Tune sends a Google Play purchase token and a request identifier over an encrypted connection to our verification service, hosted by Google Firebase. The service checks the order with Google Play and can acknowledge it. It does not receive card details, recordings, mixes or lyrics. You do not need an Anti-Tune account to buy or restore the pack."}</p>
            <p>{"We use Firebase App Check with Google Play Integrity to protect the verification service. Google uses app, device and Play licensing information and integrity tokens to check that requests come from a genuine app on a trusted device. The verification service processes the purchase token to check ownership; it does not create a customer profile or keep its own purchase history database. Standard service request logs are kept for 30 days in our default cloud log storage. Google Play retains the order under its own policies. You can use the contact below to ask about verification data or request deletion of information the studio holds."}</p>
          </section>
          <section>
            <h2>{"App services and device storage"}</h2>
            <p>{"Anti-Tune does not integrate advertising, analytics, crash reporting or an app-operated voice-upload service. These statements describe Anti-Tune’s implementation, not every practice of Android, Google Play or a provider you choose."}</p>
            <p>{"Completed takes remain in local app storage until you delete them or app data is removed. You can delete takes and saved words in the app. Clearing app data or uninstalling may remove local data, so save important copies first."}</p>
            <p>{"Temporary recording, preview and export files may be regenerated or cleaned up by Anti-Tune or Android. Interruptions and crashes can affect cleanup. Share-cache files become eligible for cleanup on a later app startup after they are 24 hours old; this is not a guarantee of deletion immediately after sharing or exactly 24 hours later."}</p>
            <p>{"Android backup and device-transfer exclusions are configured for the app’s data. Files you save or share elsewhere are separate. Storage protection depends on Android and your device; Anti-Tune does not claim additional app-level encryption."}</p>
            <p>{"Separate local-test and Google Play installations can have separate storage. Changing installation routes does not automatically migrate your takes. Do not uninstall or clear data merely to force an update."}</p>
          </section>
          <section>
            <h2>{"Support correspondence and privacy requests"}</h2>
            <p>{"If you voluntarily email OrbitalScarStudios@gmail.com, we receive your email address, message and any attachments you choose to send. We use that information to handle your request, not for advertising."}</p>
            <p>{"Please avoid sending sensitive recordings, passwords, payment details or identity documents. You do not need to send a recording to ask for help."}</p>
            <p>{"We retain ordinary support correspondence while handling the request and delete it 12 months after closure, with appropriate earlier handling of privacy or deletion requests."}</p>
            <p>{"You can contact us to ask about information the studio holds about you or request its deletion. We may need proportionate information to identify the relevant correspondence. Do not send passwords or identity documents unless a specific, appropriate need has been explained."}</p>
            <p>{"Local takes must be managed on your device. Copies exported to another provider or sent to another person must be managed with that provider or recipient."}</p>
          </section>
          <section>
            <h2>{"Audience"}</h2>
            <p>{"Anti-Tune is intended for teens and adults, not younger children. The current app does not request a date of birth or require a separate Anti-Tune account. Store age ratings and applicable market requirements are separate from this statement."}</p>
          </section>
          <section>
            <h2>{"Policy updates"}</h2>
            <p>{"We will update this policy when relevant practices change and display its effective date when published."}</p>
          </section>
        </div>
        <div className="legal-contact">
          <span>Privacy questions and support</span>
          <a href="mailto:OrbitalScarStudios@gmail.com">OrbitalScarStudios@gmail.com</a>
        </div>
        <p className="legal-updated">Effective and last updated 22 December 2026</p>
      </article>
    </main>
  );
}
