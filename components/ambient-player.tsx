'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';

export function AmbientPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const stop = () => setPlaying(false);
    audio.addEventListener('ended', stop);
    audio.addEventListener('pause', stop);
    return () => {
      audio.removeEventListener('ended', stop);
      audio.removeEventListener('pause', stop);
    };
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await audio.play();
      setPlaying(true);
    } else {
      audio.pause();
    }
  }

  return (
    <div className="ambient-player">
      <audio ref={audioRef} preload="metadata" src="/audio/studio-transmission-01.mp3" />
      <button type="button" onClick={togglePlayback} aria-label={playing ? 'Pause studio transmission' : 'Play studio transmission'}>
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
      <div>
        <span>Studio Transmission 01</span>
        <strong>{playing ? 'Now playing' : 'Press play to listen'}</strong>
      </div>
      <Volume2 className="ambient-volume" aria-hidden="true" />
    </div>
  );
}
