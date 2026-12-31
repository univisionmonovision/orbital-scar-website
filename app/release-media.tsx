import { CirclePlay } from 'lucide-react';
import './release-media.css';

const releases = {
  'fungi-forest': {
    title: 'Fungi Forest',
    trailer: 'cM41rHVsOYk',
    shots: [
      'Lichen Lantern with red and white mushrooms',
      'Glimmer Sands at level 24 with golden caps',
      'The larger Glimmer Sands colony at level 50',
      'Blue mushrooms glowing at Moonmire Pool',
      'Oldwood Thread at level 100',
    ],
  },
  'fact-or-fly': {
    title: 'Fact or Fly',
    trailer: 'eyFm2RuJ_co',
    shots: [
      'A timed Fact or Lie question in the dungeon',
      'Facing a bot in the scrapyard',
      'Anika wins after three wrong answers',
      'Izzy flies across the arena after a win',
      'An anvil above Jack in the sunny yard',
      'Main menu with solo practice, bots and online duels',
    ],
  },
  'anti-tune': { title: 'Anti-Tune', trailer: 'eRlujmbUKng', shots: [] },
  pulsebloom: { title: 'PulseBloom', trailer: '_JLMoTtr81I', shots: [] },
};

export function ReleaseMedia({ product }: { product: keyof typeof releases }) {
  const { title, trailer, shots } = releases[product];
  return (
    <div className="release-media">
      <div className="release-films">
        <a href={`https://www.youtube.com/watch?v=${trailer}`}
           aria-label={`Watch the ${title} trailer on YouTube`}>
          <CirclePlay size={20} aria-hidden="true" /> Watch trailer
        </a>
        {product === 'pulsebloom' && (
          <a href="https://www.youtube.com/watch?v=DWANNYBXU6o">
            From Dusk to Orbit
          </a>
        )}
      </div>
      {shots.length > 0 && (
        <details>
          <summary>{title} screenshots ({shots.length})</summary>
          <div className="release-shots">
            {shots.map((alt, index) => {
              const src = `/releases/${product}/${String(index + 1).padStart(2, '0')}.jpg`;
              return (
                <a key={src} href={src} aria-label={`View full size — ${alt}`}>
                  <img src={src} width="1080" height="1920" loading="lazy" decoding="async" alt={alt} />
                </a>
              );
            })}
          </div>
        </details>
      )}
    </div>
  );
}
