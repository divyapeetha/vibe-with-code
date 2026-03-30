import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] text-cyan font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <header className="mb-8 text-center z-10">
        <h1 
          className="text-5xl md:text-7xl font-bold glitch-text mb-2 tracking-tighter" 
          data-text="NEON_SERPENT"
        >
          NEON_SERPENT
        </h1>
        <div className="flex justify-between items-center border-t-2 border-b-2 border-magenta py-2 px-4 mt-4 bg-black/50">
          <span className="text-magenta tracking-widest">SCORE_DATA:</span>
          <span className="text-3xl text-cyan">{score.toString().padStart(6, '0')}</span>
        </div>
      </header>

      <main className="z-10 flex flex-col items-center gap-8 w-full">
        <SnakeGame onScore={(newScore) => {
          if (typeof newScore === 'function') {
            setScore(newScore);
          } else {
            setScore(newScore);
          }
        }} />
        <MusicPlayer />
      </main>

      <div className="fixed bottom-2 left-2 text-[10px] text-magenta/50 z-0 pointer-events-none">
        SYS.VER.9.4.2 // UNAUTHORIZED ACCESS DETECTED
      </div>
      <div className="fixed top-2 right-2 text-[10px] text-cyan/50 z-0 pointer-events-none">
        MEM: 0x00F4A2 // CPU: 99%
      </div>
    </div>
  );
}
