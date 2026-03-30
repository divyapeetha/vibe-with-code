import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

const TRACKS = [
  { id: '0x01', title: "SYNTH_WAVE_PROTOCOL.WAV", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: '0x02', title: "NEURAL_NET_LULLABY.WAV", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: '0x03', title: "CYBER_GRID_ANTHEM.WAV", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
  const prevTrack = () => setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  return (
    <div className="border-glitch p-4 bg-black/90 w-full max-w-md mx-auto mt-8 flex flex-col gap-4 relative z-20">
      <div className="flex items-center justify-between border-b border-magenta pb-2">
        <span className="text-cyan text-sm tracking-widest flex items-center gap-2">
          <Volume2 size={16} className={isPlaying ? "animate-pulse" : ""} />
          AUDIO_SUBSYSTEM
        </span>
        <span className="text-magenta text-xs">STATUS: {isPlaying ? 'ACTIVE' : 'STANDBY'}</span>
      </div>
      
      <div className="text-center py-2">
        <div className="text-xs text-cyan/70 mb-1">CURRENT_TRACK // {TRACKS[currentTrack].id}</div>
        <div className="text-xl text-glitch text-cyan truncate">
          {TRACKS[currentTrack].title}
        </div>
      </div>

      <div className="flex justify-center items-center gap-6 pt-2">
        <button onClick={prevTrack} className="text-magenta hover:text-cyan transition-colors cursor-pointer">
          <SkipBack size={24} />
        </button>
        <button onClick={togglePlay} className="text-cyan hover:text-magenta transition-colors border-2 border-current p-2 rounded-none cursor-pointer">
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button onClick={nextTrack} className="text-magenta hover:text-cyan transition-colors cursor-pointer">
          <SkipForward size={24} />
        </button>
      </div>

      <audio 
        ref={audioRef} 
        src={TRACKS[currentTrack].url} 
        onEnded={nextTrack}
        className="hidden"
      />
    </div>
  );
}
