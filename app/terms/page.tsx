import type { Metadata } from 'next';
import { Fragment } from 'react';
import { ArrowLeft, FileText, Orbit } from 'lucide-react';
import terms from '../../lib/terms-content.json';
import './terms.css';

export const metadata: Metadata = {
  title: 'App Terms of Service - Orbital Scar Studios',
  description: 'Terms for Orbital Scar Studios apps and games, including purchases, support and consumer rights.',
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="legal-page terms-page">
      <a className="terms-skip" href="#terms-content">Skip to terms</a>
      <header className="legal-header">
        <a className="brand-lockup" href="/" aria-label="Orbital Scar Studios, home">
          <span className="brand-orbit" aria-hidden="true"><Orbit /></span>
          <span><strong>Orbital Scar</strong><small>Studios</small></span>
        </a>
        <a className="legal-back" href="/"><ArrowLeft aria-hidden="true" /> Back to the studio</a>
      </header>

      <article className="legal-card terms-card" id="terms-content" tabIndex={-1}>
        <p className="section-index">Apps and games / Terms</p>
        <FileText aria-hidden="true" />
        <h1>{terms.title}</h1>
        <p className="legal-intro">{terms.intro}</p>
        <p className="terms-date">Effective date: {terms.effectiveDate}</p>

        <section className="terms-trader" aria-labelledby="trader-heading">
          <h2 id="trader-heading">Trader and contact details</h2>
          <dl>
            <div><dt>Trader</dt><dd>{terms.trader.legalName}, trading as {terms.trader.tradingName}</dd></div>
            <div><dt>Business</dt><dd>{terms.trader.businessType}</dd></div>
            <div><dt>Address</dt><dd>{terms.trader.address}</dd></div>
            <div><dt>Telephone</dt><dd>{terms.trader.phone}</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${terms.trader.email}`}>{terms.trader.email}</a></dd></div>
          </dl>
        </section>

        <nav className="terms-contents" aria-label="On this page">
          <h2>On this page</h2>
          <ol>{terms.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title.replace(/^\d+\. /, '')}</a></li>)}<li><a href="#withdrawal-form">Model withdrawal form</a></li></ol>
        </nav>

        <div className="terms-sections">
          {terms.sections.map(section => (
            <section id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
              <h2 id={`${section.id}-heading`}>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <Fragment key={index}>
                  {section.subheadings.filter(heading => heading.beforeParagraph === index).map(heading => <h3 key={heading.title}>{heading.title}</h3>)}
                  <p>{paragraph}</p>
                </Fragment>
              ))}
            </section>
          ))}
          <section id="withdrawal-form" className="terms-withdrawal" aria-labelledby="withdrawal-form-heading">
            <h2 id="withdrawal-form-heading">{terms.withdrawalForm.title}</h2>
            {terms.withdrawalForm.instructions.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <address>
              <strong>To: {terms.withdrawalForm.recipientName}</strong><br />
              {terms.withdrawalForm.recipientAddress}<br />
              <a href={`mailto:${terms.withdrawalForm.recipientEmail}`}>{terms.withdrawalForm.recipientEmail}</a>
            </address>
            <p>{terms.withdrawalForm.statement}</p>
            <dl className="terms-form-fields">
              {terms.withdrawalForm.fields.map(field => (
                <div key={field.label}>
                  <dt>{field.label}</dt>
                  <dd><span className="sr-only">To be completed by the consumer.</span>{Array.from({ length: field.lines }, (_, index) => <span className="terms-form-line" aria-hidden="true" key={index} />)}</dd>
                </div>
              ))}
            </dl>
            <p>{terms.withdrawalForm.footnote}</p>
            <p>{terms.withdrawalForm.optionalReference}</p>
            <ul className="terms-form-sources">{terms.withdrawalForm.sources.map(source => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul>
          </section>
        </div>

        <footer className="terms-footer">
          <a href="/privacy">Website and app privacy information</a>
          <a href={`mailto:${terms.trader.email}`}>Contact app support</a>
          <a href="#terms-content">Back to top</a>
        </footer>
      </article>
    </main>
  );
}
