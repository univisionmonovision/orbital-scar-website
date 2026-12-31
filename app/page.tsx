import { ArrowDown, ArrowUpRight, Orbit, FlaskConical } from 'lucide-react';
import { SignalSignup } from '@/components/signal-signup';
import { AmbientPlayer } from '@/components/ambient-player';
import './home.css';
import { ReleaseMedia } from './release-media';

const studioSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Orbital Scar Studios',
  url: 'https://orbitalscar.com',
  description: 'Independent New Zealand game studio creating original worlds with atmosphere and intention.',
  address: { '@type': 'PostalAddress', addressCountry: 'NZ' },
};

export default function Home() {
  return (
    <div className="oss-home" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }} />
      <a className="oss-skip" href="#main-content">Skip to content</a>
      <header className="oss-header oss-wrap">
        <a className="oss-brand" href="#top" aria-label="Orbital Scar Studios, home">
          <img src="/orbital-scar-logo.png" width="64" height="64" alt="" />
          <span>Orbital Scar<small>Studios</small></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#games">Our games</a>
          <a href="#studio">The studio</a>
          <a href="#support">Support <ArrowUpRight aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="oss-hero oss-wrap" aria-labelledby="oss-hero-title">
          <div className="oss-hero-copy">
            <p className="oss-kicker"><span className="oss-dot" /> Independent studio / New Zealand</p>
            <h1 id="oss-hero-title">Worlds worth<br /><em>getting lost in.</em></h1>
            <p className="oss-hero-intro">A strange little forest. Sound made visible.<br className="oss-desktop-break" /> Games and experiments with a world of their own.</p>
            <a className="oss-explore" href="#games">Find your next world <ArrowDown aria-hidden="true" /></a>
          </div>
          <figure className="oss-hero-art">
            <img src="/games/rendered/studio-worlds-collage-v1.webp" srcSet="/games/rendered/studio-worlds-collage-v1-mobile.webp 800w, /games/rendered/studio-worlds-collage-v1.webp 1600w" sizes="(max-width: 700px) 100vw, 1280px" width="1600" height="800" alt="Rendered studio-world promotional collage: the Fungi mushroom mascot, a Fact or Fly catapult flight, liquid sound and an alien landscape" fetchPriority="high" />
            <figcaption><span>Our worlds, reimagined / Promotional collage</span><a href="#games">Explore the games <ArrowUpRight aria-hidden="true" /></a></figcaption>
          </figure>
          <div className="oss-hero-foot"><span>Four releases. More taking shape.</span><span>Scroll to explore <ArrowDown aria-hidden="true" /></span></div>
        </section>

        <section id="games" className="oss-games oss-wrap" aria-labelledby="oss-games-title">
          <span id="first-signal" className="oss-anchor" />
          <div className="oss-section-heading">
            <p className="oss-kicker">01 / Out in the world</p>
            <h2 id="oss-games-title">Different worlds.<br /><span>Follow your curiosity.</span></h2>
          </div>

          <article className="oss-forest" id="fungi-forest" aria-labelledby="oss-forest-title">
            <figure className="oss-forest-render"><img src="/games/rendered/fungi-woodland-collage-v1.webp" srcSet="/games/rendered/fungi-woodland-collage-v1-mobile.webp 700w, /games/rendered/fungi-woodland-collage-v1.webp 1400w" sizes="(max-width: 700px) 100vw, 1280px" width="1400" height="700" alt="Promotional woodland illustration of the Fungi mascot among ferns, mushrooms and glowing roots" loading="lazy" /><figcaption>Promotional artwork / Fungi Forest</figcaption></figure>
            <div className="oss-forest-copy">
              <img className="oss-forest-study" src="/games/forest-thread-study.svg" width="360" height="96" alt="" aria-hidden="true" />
              <p className="oss-state"><span className="oss-dot" /> Available now · Android</p>
              <p className="oss-project-number">A world taking root</p>
              <h3 id="oss-forest-title">Fungi<br />Forest<span aria-hidden="true">↗</span></h3>
              <p className="oss-project-description">Care for mushroom colonies, weave their underground mycelium and help each grove grow. Spores accumulate while you are away; return to explore habitats, meet Forest Friends and record discoveries at your own pace.</p>
              <div className="oss-project-actions">
                <a className="oss-button oss-button-dark" href="https://play.google.com/store/apps/details?id=com.mushroomforest">Get Fungi Forest on Google Play <ArrowUpRight aria-hidden="true" /></a>
                <ReleaseMedia product="fungi-forest" />
                <a className="oss-small-link" href="/privacy/fungi-forest">Privacy information</a>
              </div>
            </div>
            <figure className="oss-forest-screen">
              <img src="/games/fungi-gameplay.webp" width="720" height="1280" alt="Fungi Forest gameplay showing a mushroom colony and its connections on the forest floor" loading="lazy" />
              <figcaption>Inside the forest / Gameplay</figcaption>
            </figure>
            <span className="oss-forest-label" aria-hidden="true">Small discoveries. Deeper roots.</span>
          </article>

          <article className="oss-pulse" id="pulsebloom" aria-labelledby="oss-pulse-title">
            <img src="/games/rendered/pulse-rendered-soundscape-v1.webp" srcSet="/games/rendered/pulse-rendered-soundscape-v1-mobile.webp 700w, /games/rendered/pulse-rendered-soundscape-v1.webp 1400w" sizes="(max-width: 700px) 100vw, 1280px" width="1400" height="700" alt="" className="oss-pulse-render" aria-hidden="true" loading="lazy" />
            <div className="oss-pulse-copy">
              <p className="oss-state"><span className="oss-dot" /> Available now · Android</p>
              <h3 id="oss-pulse-title">PulseBloom</h3>
              <p className="oss-feature-line">Let sound<br /><em>take shape.</em></p>
              <p className="oss-project-description">Choose a visual mode, layer effects and set the colour mood. Waves, particles and flowing geometry respond to your music while the controls fade out of the way.</p>
              <div className="oss-project-actions">
                <a className="oss-button oss-button-light" href="https://play.google.com/store/apps/details?id=nz.co.pulsebloom">Get PulseBloom on Google Play <ArrowUpRight aria-hidden="true" /></a>
                <ReleaseMedia product="pulsebloom" />
                <a className="oss-small-link" href="/privacy/pulsebloom">Privacy information</a>
              </div>
            </div>
            <div className="oss-pulse-gallery" aria-label="PulseBloom app captures with decorative sound-inspired artwork">
              <img className="oss-pulse-burst" src="/games/pulse-sound-burst.svg" width="680" height="820" alt="" aria-hidden="true" />
              <figure><img src="/games/pulse-orange-patterns-20261029.webp" width="600" height="1200" alt="PulseBloom app capture showing overlapping orange geometric patterns" loading="lazy" /><figcaption>01 / Orange patterns</figcaption></figure>
              <figure><img src="/games/pulse-violet-waves-20261029.webp" width="600" height="1200" alt="PulseBloom app capture showing violet waveforms, rings and flowing colour" loading="lazy" /><figcaption>02 / Violet waves</figcaption></figure>
              <p className="oss-pulse-art-note">App captures surrounded by sound-inspired illustration.</p>
            </div>
          </article>
          <article className="oss-anti" id="anti-tune" aria-labelledby="oss-anti-title">
            <figure className="oss-anti-art">
              <img src="/games/anti-tune-feature.png" width="1024" height="500" alt="Anti-Tune promotional artwork: a lime-green microphone with red horns and a jagged neon waveform" loading="lazy" />
              <figcaption>Promotional artwork / Anti-Tune</figcaption>
            </figure>
            <div className="oss-anti-copy"><div className="oss-anti-heading">
              <p className="oss-state"><span className="oss-dot oss-anti-dot" aria-hidden="true" /> Available now · Android</p>
              <h3 id="oss-anti-title">Anti-Tune</h3>
              <p className="oss-feature-line">Good sound,<br /><em>gone bad.</em></p></div><div className="oss-anti-details">
              <p className="oss-project-description">One voice. 50 ways to ruin it. Try Helium Leak, race past in stereo or get into an argument with yourself. Start with 25 free filters and nine free backing tracks. An optional one-time purchase unlocks 25 more filters.</p>
              <div className="oss-project-actions"><a className="oss-button oss-button-light" href="https://play.google.com/store/apps/details?id=com.orbitalscar.antitune">Get Anti-Tune on Google Play <ArrowUpRight aria-hidden="true" /></a>
                <ReleaseMedia product="anti-tune" /></div>
              <div className="oss-app-links" aria-label="Anti-Tune information">
                <a className="oss-hear" href="/anti-tune">Hear all six new filters →</a>
                <a href="/privacy/anti-tune">Anti-Tune privacy</a>
                <a href="mailto:hello@orbitalscar.com?subject=Anti-Tune%20support">Anti-Tune support</a>
              </div>
              <aside className="oss-anti-teaser" aria-label="More from Anti"><p className="oss-kicker">A signal from Anti</p><p>More Anti is taking shape. A few small ways to make the everyday less predictable.</p></aside></div>
            </div>
          </article>
          <div className="oss-lab-projects oss-released-fact">
            <article className="oss-fact-feature" id="fact-or-fly" aria-labelledby="oss-fact-title"><figure className="oss-lab-render"><img src="/games/rendered/fact-launch-render-v1.webp" srcSet="/games/rendered/fact-launch-render-v1-mobile.webp 600w, /games/rendered/fact-launch-render-v1.webp 1100w" sizes="(max-width: 700px) 100vw, 1280px" width="1100" height="550" alt="Promotional illustration of the navy Fact or Fly stickperson launched from a wooden catapult" loading="lazy" /><figcaption>Rendered launch illustration / Not gameplay</figcaption></figure><div className="oss-lab-entry"><figure className="oss-lab-study"><img src="/games/fact-launch-study.svg" width="120" height="112" alt="" aria-hidden="true" /><figcaption>Launch study</figcaption></figure><div><h3 id="oss-fact-title">Fact or Fly</h3><p>Pick true or false before time runs out. Build a streak in Solo Practice, play offline against bots, or challenge friends online. A wrong answer can send your stick figure flying.</p><div className="oss-project-actions"><a className="oss-button oss-button-light" href="https://play.google.com/store/apps/details?id=nz.factorfly.game">Get Fact or Fly on Google Play <ArrowUpRight aria-hidden="true" /></a>
                <ReleaseMedia product="fact-or-fly" /></div><div className="oss-app-links" aria-label="Fact or Fly information"><a href="https://fact-or-fly.web.app/privacy">Fact or Fly privacy</a><a href="https://fact-or-fly.web.app/delete-account">Delete your Fact or Fly account</a><a href="mailto:hello@orbitalscar.com?subject=Fact%20or%20Fly%20support">Fact or Fly support</a></div></div></div><span className="oss-lab-status">Available now · Android</span></article>
          </div>
        </section>

        <section className="oss-lab oss-wrap" aria-labelledby="oss-lab-title">
          <div className="oss-lab-heading"><p className="oss-kicker">02 / On the workbench</p><h2 id="oss-lab-title">Still finding<br />their orbit.</h2><p>A look at work in progress.<br />These projects are not publicly released.</p></div>
          <div className="oss-lab-projects">
            <article className="oss-alien-feature"><figure className="oss-lab-render"><img src="/games/rendered/alien-environment-concept-v1.webp" srcSet="/games/rendered/alien-environment-concept-v1-mobile.webp 600w, /games/rendered/alien-environment-concept-v1.webp 1100w" sizes="(max-width: 700px) 100vw, 1280px" width="1100" height="550" alt="Exploratory alien environment concept with rock arches, strange plants and a distant ringed planet; no creature design" loading="lazy" /><figcaption>Environment exploration / Concept, not gameplay</figcaption></figure><div className="oss-lab-entry"><span className="oss-concept-seal" aria-hidden="true"><Orbit /></span><div><span className="oss-lab-index">02</span><h3>Gnawfall</h3><p>A creature-focused prototype still finding its shape. Its characters are provisional, and the play experience is still being explored.</p></div></div><span className="oss-lab-status">Prototype <Orbit aria-hidden="true" /></span></article>
            <article className="oss-echo-feature" id="echos-folly" aria-labelledby="oss-echo-title">
              <figure className="oss-lab-render"><img src="/games/echo-scrapyard-concept.jpg" width="1600" height="800" alt="A battered robot with a glowing cyan eye looks out across an alien scrapyard at dusk" loading="lazy" /><figcaption>Concept artwork / Not gameplay</figcaption></figure>
              <div className="oss-lab-entry oss-echo-entry"><span className="oss-concept-seal" aria-hidden="true"><Orbit /></span><div>
                <h3 id="oss-echo-title">Echo’s Folly</h3>
                <p className="oss-echo-tagline">Awoken broken, strive to survive.</p>
                <p>Echo is a battered little robot in an alien scrapyard that would rather keep it that way. Take back salvage sites, haul the parts home and turn scrap into upgrades. Then head back out and see what your handiwork can survive.</p>
              </div></div><span className="oss-lab-status">In development <FlaskConical aria-hidden="true" /></span>
            </article>
          </div>
        </section>

        <section id="studio" className="oss-studio oss-wrap" aria-labelledby="oss-studio-title">
          <div className="oss-studio-art"><img src="/orbital-scar-logo.png" width="420" height="420" alt="Orbital Scar Studios — a scarred planet crossing an orbital ring" loading="lazy" /></div>
          <div><p className="oss-kicker">03 / Orbital Scar Studios</p><h2 id="oss-studio-title">Independent by design.<br />Made in New Zealand.</h2><p className="oss-studio-description">We create original games with atmosphere and intention. Each project follows its own curiosity, from the forest floor to a world made of sound.</p><div className="oss-app-links" aria-label="Studio videos"><a href="https://www.youtube.com/@OrbitalScar/shorts">Watch our Shorts on YouTube</a></div><div className="oss-studio-audio"><p>A little of our atmosphere</p><AmbientPlayer /></div></div>
        </section>

        <section id="signal" className="oss-news oss-wrap" aria-labelledby="oss-news-title">
          <div><p className="oss-kicker">An occasional transmission</p><h2 id="oss-news-title">Keep a little space<br />for what comes next.</h2><p>Studio news, new releases and work in progress.</p></div>
          <SignalSignup />
        </section>
      </main>

      <footer id="support" className="oss-footer oss-wrap">
        <div className="oss-footer-top"><div><p className="oss-kicker">Support / Say hello</p><a className="oss-contact" href="mailto:hello@orbitalscar.com">hello@orbitalscar.com <ArrowUpRight aria-hidden="true" /></a><p>For app support, include the app name and what happened.</p></div><a className="oss-back-top" href="#top">Back to top ↑</a></div>
        <div className="oss-footer-bottom"><span>© 2026 Orbital Scar Studios</span><nav aria-label="Legal information"><a href="/terms">App terms</a><a href="/privacy">Studio privacy</a><a href="/privacy/fungi-forest">Fungi Forest privacy</a><a href="/privacy/pulsebloom">PulseBloom privacy</a><a href="/privacy/anti-tune">Anti-Tune privacy</a><a href="https://fact-or-fly.web.app/privacy">Fact or Fly privacy</a></nav></div>
      </footer>
    </div>
  );
}
