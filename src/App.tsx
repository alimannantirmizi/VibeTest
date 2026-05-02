/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { MusicPlayer, DUMMY_TRACKS } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { NeonBackground } from './components/NeonBackground';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Music2, BarChart3, Trophy } from 'lucide-react';

export default function App() {
  const [visualizerBlast, setVisualizerBlast] = useState(false);
  const [colorShift, setColorShift] = useState(0);

  const handleScore = useCallback(() => {
    setVisualizerBlast(true);
    setColorShift(prev => prev + 1);
    setTimeout(() => setVisualizerBlast(false), 500);
  }, []);

  const getThemeColor = () => {
    const colors = ['#22d3ee', '#a855f7', '#ec4899', '#f59e0b', '#10b981'];
    return colors[colorShift % colors.length];
  };

  const themeColor = getThemeColor();

  return (
    <div className="relative min-h-screen flex flex-col bg-dark-bg text-gray-100 font-sans overflow-hidden">
      <NeonBackground />
      <div className="scanline" />
      
      {/* Header / HUD */}
      <header className="relative z-10 flex items-center justify-between px-8 py-4 border-b border-neon-cyan/20 bg-black/60 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-none flex items-center justify-center shadow-[0_0_15px_rgba(0,255,255,0.6)] glitch-anim">
            <Zap size={24} className="text-black" fill="black" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight uppercase italic pixel-font neon-text-cyan">
              NEURAL_SNAKE <span className="text-neon-purple font-sans text-xs">v3.0.glitch</span>
            </h1>
            <p className="text-[10px] text-neon-cyan/50 font-mono tracking-[0.3em] uppercase">
              // COGNITIVE_INTERFACE_ENGAGED
            </p>
          </div>
        </div>
        
        <div className="flex gap-12">
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-mono">STATUS_BIT</p>
            <p className="text-xl font-black font-mono text-neon-cyan neon-text-cyan uppercase tracking-tighter">
              ENCRYPTED
            </p>
          </div>
          <div className="text-right border-l border-neon-cyan/20 pl-12 hidden md:block">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-mono">NODE_FREQ</p>
            <p className="text-xl font-black font-mono text-neon-purple neon-text-magenta tracking-tighter">
              60.00Hz
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[320px_1fr_320px] gap-6 p-6 overflow-hidden pb-32">
        
        {/* Left Column: Playlist HUD */}
        <motion.section 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="hud-panel p-5 flex flex-col gap-4 overflow-y-auto hidden lg:flex border-neon-cyan/20"
        >
          <div className="flex items-center gap-2 mb-2">
            <Music2 size={14} className="text-neon-cyan" />
            <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest pixel-font">DATA_QUEUE_STREAMS</h2>
          </div>
          
          <div className="space-y-2">
            {DUMMY_TRACKS.map((track, i) => (
              <div 
                key={track.id}
                className={`group border rounded-none p-3 flex items-center gap-3 transition-colors ${i === 0 ? 'bg-neon-cyan/10 border-neon-cyan/40' : 'hover:bg-white/5 border-white/5'}`}
              >
                <div className={`w-10 h-10 rounded-none border flex items-center justify-center ${i === 0 ? 'bg-neon-cyan/40 border-neon-cyan/40' : 'bg-white/5 border-white/10'}`}>
                  {i === 0 ? (
                    <div className="flex gap-[2px] items-end">
                      <div className="w-1 h-3 bg-neon-cyan animate-pulse"></div>
                      <div className="w-1 h-5 bg-neon-cyan animate-pulse delay-75"></div>
                      <div className="w-1 h-2 bg-neon-cyan animate-pulse delay-150"></div>
                    </div>
                  ) : (
                    <div className="w-1.5 h-1.5 bg-gray-600"></div>
                  )}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className={`text-xs font-bold truncate pixel-font tracking-wide ${i === 0 ? 'text-neon-cyan' : 'text-gray-300'}`}>{track.title}</p>
                  <p className="text-[10px] text-gray-500 truncate font-mono uppercase italic">{track.artist}</p>
                </div>
                <div className="text-[10px] font-mono text-gray-500 italic">x{i + 1}</div>
              </div>
            ))}
          </div>

          <div className="mt-auto p-4 border-t border-white/5 text-center">
            <p className="text-[10px] text-neon-cyan/40 font-mono uppercase tracking-tighter">
              {">"} SYSTEM_SYNC_ACTIVE
            </p>
          </div>
        </motion.section>

        {/* Center Column: Game Engine */}
        <section className="flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-full flex justify-center"
          >
            <SnakeGame onScore={handleScore} />
          </motion.div>
        </section>

        {/* Right Column: Visualizer/Stats HUD */}
        <motion.section 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex flex-col gap-6 hidden lg:flex"
        >
          <div className="hud-panel p-5 flex-1 flex flex-col relative overflow-hidden border-neon-purple/20">
            <AnimatePresence>
              {visualizerBlast && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 0.2, scale: 2 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-0 rounded-full blur-3xl"
                  style={{ backgroundColor: themeColor }}
                />
              )}
            </AnimatePresence>
            
            <div className="flex items-center gap-2 mb-6 relative z-10">
              <BarChart3 size={14} style={{ color: themeColor }} />
              <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest pixel-font">WAVEFORM_ANALYTICS</h2>
            </div>
            <div className="flex-1 flex items-end gap-1.5 px-2 relative z-10">
              {[30, 50, 80, 60, 95, 75, 45, 30, 55, 70, 40].map((h, i) => (
                <motion.div 
                  key={`${i}-${colorShift}`}
                  animate={{ 
                    height: visualizerBlast ? ['100%', `${h}%`] : [`${h}%`, `${Math.min(100, h + 20)}%`, `${h}%`],
                    backgroundColor: visualizerBlast ? '#ffffff' : themeColor,
                  }}
                  transition={{ 
                    duration: visualizerBlast ? 0.2 : (0.5 + Math.random()), 
                    repeat: visualizerBlast ? 0 : Infinity 
                  }}
                  className="flex-1 rounded-none opacity-80"
                  style={{ backgroundColor: themeColor, boxShadow: `0 0 10px ${themeColor}44` }}
                />
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-gray-500">
                <span>BUFFER_STREAM</span>
                <span>{">"} STABLE</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-gray-500">
                <span>ENCODING</span>
                <span>BIT_DEPTH_32</span>
              </div>
            </div>
          </div>

          <div className="hud-panel p-5 border-neon-purple/40">
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={14} className="text-neon-purple" />
              <h2 className="text-[11px] font-semibold text-neon-purple uppercase tracking-widest pixel-font">ELITE_ARCHIVE</h2>
            </div>
            <div className="space-y-3">
              {[
                { name: 'MACHINE_01', score: '12400' },
                { name: 'GHOST_PULSE', score: '09150' },
                { name: 'SUBJECT_YOU', score: '04280' }
              ].map((entry, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-mono tracking-tighter uppercase font-bold">0x{i+1}: {entry.name}</span>
                  <span className={`font-mono pixel-font text-lg ${i === 2 ? 'text-neon-cyan neon-text-cyan font-bold' : 'text-gray-200'}`}>{entry.score}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      <MusicPlayer />
    </div>
  );
}


