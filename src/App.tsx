/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Activity, Terminal, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00ffff] font-mono selection:bg-[#ff00ff]/30 overflow-hidden relative">
      {/* CRT Effects */}
      <div className="crt-overlay" />
      <div className="scanline" />

      {/* Header */}
      <header className="relative z-10 p-4 flex justify-between items-center border-b-2 border-[#00ffff] bg-black/80">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#00ffff] flex items-center justify-center glitch-border">
            <Terminal className="w-8 h-8 text-black" />
          </div>
          <div>
            <h1 className="text-2xl font-pixel glitch-text tracking-tighter leading-none uppercase">System.Rhythm</h1>
            <p className="text-[10px] text-[#ff00ff] uppercase tracking-[0.4em] mt-1">Protocol: 0xSNAKE_GLITCH</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-12">
          <div className="flex flex-col items-end">
            <span className="text-[10px] opacity-50 uppercase tracking-widest">Uptime</span>
            <span className="text-xs font-pixel">99.9999%</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] opacity-50 uppercase tracking-widest">Signal</span>
            <span className="text-xs font-pixel text-[#ff00ff]">ENCRYPTED</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-4 py-2 border-2 border-[#ff00ff] magenta-glow flex items-center gap-3">
            <ShieldAlert className="w-4 h-4 text-[#ff00ff] animate-pulse" />
            <span className="text-[10px] font-pixel uppercase text-[#ff00ff]">Unauthorized Access</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: System Logs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="lg:col-span-3 space-y-6"
        >
          <div className="p-4 border-2 border-[#00ffff]/30 bg-black/50">
            <div className="flex items-center gap-2 mb-4 border-b border-[#00ffff]/30 pb-2">
              <Activity className="w-4 h-4" />
              <h2 className="text-xs font-pixel uppercase">Log_Output</h2>
            </div>
            <div className="space-y-2 text-[10px] font-mono leading-tight opacity-70">
              <p className="text-[#ff00ff]">[INIT] Booting neural interface...</p>
              <p>[OK] Grid initialized 20x20</p>
              <p>[OK] Audio buffer synchronized</p>
              <p className="text-[#ff00ff]">[WARN] Memory leak detected in sector 7G</p>
              <p>[INFO] Waiting for user input...</p>
              <p className="animate-pulse">_</p>
            </div>
          </div>

          <div className="p-4 border-2 border-[#ff00ff]/30 bg-black/50">
            <h2 className="text-xs font-pixel uppercase mb-4 text-[#ff00ff]">Subsystem_Status</h2>
            <div className="space-y-4">
              {['Visuals', 'Audio', 'Logic', 'Sync'].map((sys) => (
                <div key={sys} className="space-y-1">
                  <div className="flex justify-between text-[8px] uppercase">
                    <span>{sys}</span>
                    <span>{Math.floor(Math.random() * 40 + 60)}%</span>
                  </div>
                  <div className="h-1 bg-[#00ffff]/10 w-full">
                    <div className="h-full bg-[#ff00ff]" style={{ width: `${Math.random() * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Center: The Void (Game) */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div className="mb-4 text-center">
            <span className="text-[8px] uppercase tracking-[0.5em] opacity-50">Central.Processing.Unit</span>
          </div>
          <SnakeGame />
        </motion.div>

        {/* Right: Audio Matrix */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="lg:col-span-3 flex flex-col items-center lg:items-end"
        >
          <div className="mb-4 w-full text-right">
            <span className="text-[8px] uppercase tracking-[0.5em] opacity-50 text-[#ff00ff]">Waveform.Analysis</span>
          </div>
          <MusicPlayer />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full p-2 bg-black border-t-2 border-[#00ffff] z-20 flex justify-between items-center px-6">
        <p className="text-[8px] font-pixel uppercase tracking-widest opacity-50">
          Terminal ID: {Math.random().toString(16).slice(2, 10).toUpperCase()}
        </p>
        <p className="text-[8px] font-pixel uppercase tracking-widest text-[#ff00ff]">
          &copy; 2026 MACHINE_RHYTHM_CORP
        </p>
      </footer>
    </div>
  );
}


