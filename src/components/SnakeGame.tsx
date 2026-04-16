import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Point, GameState } from '../types';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';
import { Activity, RotateCcw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
    food: { x: 5, y: 5 },
    direction: 'UP',
    score: 0,
    isGameOver: false,
    isPaused: true,
  });
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateTimeRef = useRef<number>(0);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
      food: { x: 5, y: 5 },
      direction: 'UP',
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (gameState.isGameOver || gameState.isPaused) return;

    setGameState(prev => {
      const head = { ...prev.snake[0] };
      switch (prev.direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      if (
        head.x < 0 || head.x >= GRID_SIZE ||
        head.y < 0 || head.y >= GRID_SIZE ||
        prev.snake.some(segment => segment.x === head.x && segment.y === head.y)
      ) {
        return { ...prev, isGameOver: true };
      }

      const newSnake = [head, ...prev.snake];
      let newFood = prev.food;
      let newScore = prev.score;

      if (head.x === prev.food.x && head.y === prev.food.y) {
        newFood = generateFood(newSnake);
        newScore += 10;
        setSpeed(s => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return { ...prev, snake: newSnake, food: newFood, score: newScore };
    });
  }, [gameState.isGameOver, gameState.isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setGameState(prev => {
        if (prev.isGameOver) return prev;
        
        switch (e.key) {
          case 'ArrowUp': if (prev.direction !== 'DOWN') return { ...prev, direction: 'UP', isPaused: false }; break;
          case 'ArrowDown': if (prev.direction !== 'UP') return { ...prev, direction: 'DOWN', isPaused: false }; break;
          case 'ArrowLeft': if (prev.direction !== 'RIGHT') return { ...prev, direction: 'LEFT', isPaused: false }; break;
          case 'ArrowRight': if (prev.direction !== 'LEFT') return { ...prev, direction: 'RIGHT', isPaused: false }; break;
          case ' ': return { ...prev, isPaused: !prev.isPaused };
        }
        return prev;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const animate = (time: number) => {
    if (time - lastUpdateTimeRef.current > speed) {
      moveSnake();
      lastUpdateTimeRef.current = time;
    }
    gameLoopRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(animate);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#00ffff22';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(
      gameState.food.x * cellSize + 2,
      gameState.food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );
    ctx.shadowBlur = 0;

    gameState.snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#00ffff88';
      ctx.shadowBlur = isHead ? 15 : 5;
      ctx.shadowColor = '#00ffff';
      
      ctx.fillRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );
    });
    ctx.shadowBlur = 0;
  }, [gameState]);

  return (
    <div className="relative flex flex-col items-center gap-4 p-6 bg-black border-4 border-[#00ffff] glitch-border">
      <div className="flex justify-between w-full items-center mb-2">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#ff00ff]" />
          <span className="text-[10px] font-pixel text-[#ff00ff] uppercase">Score: {gameState.score}</span>
        </div>
        <button 
          onClick={() => setGameState(p => ({ ...p, isPaused: !p.isPaused }))}
          className="p-1 border-2 border-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-all"
        >
          {gameState.isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="border-2 border-[#00ffff]/50"
        />
        
        <AnimatePresence>
          {gameState.isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10 p-4 text-center"
            >
              <h2 className="text-xl font-pixel text-[#ff00ff] glitch-text mb-4">SYSTEM_FAILURE</h2>
              <p className="text-xs font-pixel text-[#00ffff] mb-8">DATA_LOSS: {gameState.score}</p>
              <button
                onClick={resetGame}
                className="px-6 py-2 border-2 border-[#00ffff] text-[#00ffff] font-pixel text-[10px] hover:bg-[#00ffff] hover:text-black transition-all uppercase"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}

          {gameState.isPaused && !gameState.isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-10 pointer-events-none"
            >
              <p className="text-[10px] font-pixel text-[#00ffff] animate-pulse uppercase tracking-tighter">Awaiting_Command</p>
              <p className="text-[8px] font-pixel text-[#ff00ff] mt-2 opacity-50 uppercase">[Press Space]</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full flex justify-between text-[8px] font-pixel text-[#00ffff]/40 uppercase">
        <span>[Arrows] Move</span>
        <span>[Space] Pause</span>
      </div>
    </div>
  );
};

export default SnakeGame;
