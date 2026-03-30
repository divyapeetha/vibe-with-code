import { useEffect, useRef, useState } from 'react';

const GRID_SIZE = 20;
const TILE_SIZE = 20;
const CANVAS_SIZE = GRID_SIZE * TILE_SIZE;

export default function SnakeGame({ onScore }: { onScore: (s: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameOver, setGameOver] = useState(false);

  const state = useRef({
    snake: [{ x: 10, y: 10 }],
    dir: { x: 0, y: -1 },
    nextDir: { x: 0, y: -1 },
    food: { x: 5, y: 5 },
    lastUpdate: 0,
    score: 0
  });

  const resetGame = () => {
    state.current = {
      snake: [{ x: 10, y: 10 }],
      dir: { x: 0, y: -1 },
      nextDir: { x: 0, y: -1 },
      food: { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) },
      lastUpdate: performance.now(),
      score: 0
    };
    onScore(0);
    setGameOver(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      const { dir } = state.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dir.y === 0) state.current.nextDir = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dir.y === 0) state.current.nextDir = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dir.x === 0) state.current.nextDir = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dir.x === 0) state.current.nextDir = { x: 1, y: 0 };
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const loop = (time: number) => {
      animationFrameId = requestAnimationFrame(loop);

      if (gameOver) return;

      if (time - state.current.lastUpdate > 100) {
        state.current.lastUpdate = time;
        update();
        draw(ctx);
      }
    };

    const update = () => {
      const s = state.current;
      s.dir = s.nextDir;
      const head = s.snake[0];
      const newHead = { x: head.x + s.dir.x, y: head.y + s.dir.y };

      // Wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        return;
      }

      // Self collision
      if (s.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return;
      }

      s.snake.unshift(newHead);

      // Food collision
      if (newHead.x === s.food.x && newHead.y === s.food.y) {
        s.score += 10;
        onScore(s.score);
        s.food = {
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE)
        };
      } else {
        s.snake.pop();
      }
    };

    const draw = (ctx: CanvasRenderingContext2D) => {
      // Clear
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      // Draw Food
      ctx.fillStyle = '#FF00FF'; // Magenta
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#FF00FF';
      ctx.fillRect(state.current.food.x * TILE_SIZE, state.current.food.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);

      // Draw Snake
      ctx.fillStyle = '#00FFFF'; // Cyan
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00FFFF';
      state.current.snake.forEach(segment => {
        ctx.fillRect(segment.x * TILE_SIZE, segment.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      });
      ctx.shadowBlur = 0; // reset
    };

    // Initial draw
    draw(ctx);
    animationFrameId = requestAnimationFrame(loop);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [gameOver, onScore]);

  return (
    <div className="relative border-glitch p-1 bg-black inline-block">
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="block"
      />
      {gameOver && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-magenta z-10 backdrop-blur-sm">
          <h2 
            className="text-4xl glitch-text-magenta mb-6"
            data-text="SYSTEM FAILURE"
          >
            SYSTEM FAILURE
          </h2>
          <button 
            onClick={resetGame}
            className="px-6 py-2 border-glitch text-cyan bg-black hover:bg-cyan hover:text-black transition-colors uppercase tracking-widest cursor-pointer"
          >
            REBOOT_SEQUENCE
          </button>
        </div>
      )}
    </div>
  );
}
