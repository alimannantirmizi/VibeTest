import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export const SnakeGame: React.FC<{ onScore?: () => void }> = ({ onScore }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [particles, setParticles] = useState<Particle[]>([]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload retro beat sound
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
    audioRef.current.volume = 0.4;
  }, []);

  const generateFood = useCallback(() => {
    const x = Math.floor(Math.random() * GRID_SIZE);
    const y = Math.floor(Math.random() * GRID_SIZE);
    return { x, y };
  }, []);

  const createBlast = (x: number, y: number, canvasWidth: number) => {
    const size = canvasWidth / GRID_SIZE;
    const centerX = x * size + size / 2;
    const centerY = y * size + size / 2;
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      newParticles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        color: Math.random() > 0.5 ? '#ff00ff' : '#00ffff'
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    
    if (onScore) onScore();

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood());
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setParticles([]);
  };

  const checkCollision = (head: Point, currentSnake: Point[]) => {
    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) return true;
    
    // Self collision (skip the last tail segment being removed in this turn)
    for (let i = 0; i < currentSnake.length - 1; i++) {
      const segment = currentSnake[i];
      if (head.x === segment.x && head.y === segment.y) return true;
    }
    
    return false;
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (checkCollision(newHead, prevSnake)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood());
        if (canvasRef.current) createBlast(food.x, food.y, canvasRef.current.width);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  // Particle Animation Loop
  useEffect(() => {
    if (particles.length === 0) return;
    
    let animationId: number;
    const update = () => {
      setParticles(prev => 
        prev.map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          life: p.life - 0.03
        })).filter(p => p.life > 0)
      );
      animationId = requestAnimationFrame(update);
    };
    
    animationId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationId);
  }, [particles.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, Math.max(50, GAME_SPEED - Math.floor(score / 50) * 5));
    return () => clearInterval(interval);
  }, [moveSnake, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff00ff'; // Neon Pink
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(food.x * size + size / 2, food.y * size + size / 2, size / 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Draw Snake
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00ffff'; // Neon Blue
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ffff' : 'rgba(0, 255, 255, 0.6)';
      ctx.fillRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2);
      
      // Connection effect
      if (index < snake.length - 1) {
        const next = snake[index + 1];
        ctx.fillRect(
          Math.min(segment.x, next.x) * size + size/4,
          Math.min(segment.y, next.y) * size + size/4,
          Math.abs(segment.x - next.x) * size + size/2,
          Math.abs(segment.y - next.y) * size + size/2
        );
      }
    });

    // Draw Particles
    ctx.shadowBlur = 0;
    particles.forEach(p => {
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
    });
    ctx.globalAlpha = 1.0;

  }, [snake, food, particles]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-xl">
      <div className="flex items-center justify-between w-full px-4 mb-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-neon-cyan uppercase tracking-widest mb-1 font-mono pixel-font">// ACCUMULATED_NODES</span>
          <span className="text-4xl font-black font-mono neon-text-cyan pixel-font">
            {score.toString().padStart(6, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-mono pixel-font">// KERNEL_STATUS</span>
          <span className={`text-md font-bold font-mono pixel-font ${gameOver ? 'text-neon-pink' : isPaused ? 'text-yellow-500' : 'neon-text-cyan'}`}>
            {gameOver ? '[ CRITICAL_FAULT ]' : isPaused ? '[ IDLE_LOOP ]' : '[ RT_EXECUTION ]'}
          </span>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="relative aspect-square w-full p-4 bg-black/80 rounded-none border-2 border-neon-cyan/40 shadow-[0_0_50px_rgba(0,255,255,0.2)] overflow-hidden"
      >
        <canvas 
          ref={canvasRef}
          width={500}
          height={500}
          className="w-full h-full block"
        />

        {/* Background Grid Lines from design */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '20px 20px' }}
        />

        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center z-10"
            >
              {gameOver ? (
                <div className="glitch-anim">
                  <div className="w-16 h-1 bg-neon-pink mx-auto mb-4 shadow-[0_0_10px_#ff00ff]"></div>
                  <h2 className="text-5xl font-bold text-neon-pink mb-4 italic uppercase tracking-tighter pixel-font">SEGMENTATION_FAULT</h2>
                  <p className="text-gray-400 mb-8 font-mono text-xs uppercase tracking-widest font-bold">ADDRESS_LEAK: 0x{score * 1024} // RECOVERY_REQUIRED</p>
                  <button 
                    onClick={resetGame}
                    className="px-10 py-4 bg-neon-pink text-black font-bold uppercase tracking-widest rounded-none hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,0,255,0.6)] cursor-pointer pixel-font text-xl"
                  >
                    INITIATE_REBOOT
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-16 h-1 bg-neon-cyan mb-4 shadow-[0_0_10px_#00ffff]"></div>
                  <h2 className="text-5xl font-bold text-white mb-2 italic uppercase tracking-tighter pixel-font">NEURAL_INTERFACE</h2>
                  <p className="text-gray-500 mb-8 max-w-xs text-[10px] font-mono uppercase tracking-[0.2em] leading-relaxed">
                    {">"} SYNCING NEUROLINK...<br />
                    {">"} ARROW_KEYS: SPATIAL_COORDINATION<br />
                    {">"} NODES: ENERGY_REPLENISHMENT
                  </p>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-12 py-5 border-2 border-neon-cyan text-neon-cyan font-black uppercase tracking-[0.3em] rounded-none hover:bg-neon-cyan/10 transition-all shadow-[0_0_40px_rgba(0,255,255,0.3)] cursor-pointer pixel-font text-2xl"
                  >
                    CONNECT_NODE
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 mt-2">
        <div className="px-6 py-2 bg-neon-cyan/5 border border-neon-cyan/20 rounded-none text-[12px] font-mono tracking-widest uppercase text-neon-cyan pixel-font">
          [ U/D/L/R ]: VECTOR_CTRL
        </div>
        <div className="px-6 py-2 bg-neon-cyan/5 border border-neon-cyan/20 rounded-none text-[12px] font-mono tracking-widest uppercase text-neon-cyan pixel-font">
          [ SPACE ]: HALT_STREAM
        </div>
      </div>
    </div>
  );
};
