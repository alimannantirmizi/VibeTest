import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI-Symphony #041',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=500',
  },
  {
    id: '2',
    title: 'Midnight Protocol',
    artist: 'Neural Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1633513364375-9686e0811eef?q=80&w=500',
  },
  {
    id: '3',
    title: 'Data Stream',
    artist: 'Algorithmic Lo-fi',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=500',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100 || 0);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-t-2 border-neon-cyan/40 px-8 py-4 flex items-center gap-10">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      {/* Now Playing info */}
      <div className="flex items-center gap-4 w-[320px]">
        <motion.div 
          key={currentTrack.id}
          className="w-14 h-14 bg-black border border-neon-cyan/40 flex items-center justify-center overflow-hidden rounded-none relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/10 to-neon-purple/10 animate-pulse"></div>
          {isPlaying ? (
             <motion.div 
               animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 180, 270, 360] }}
               transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
               className="w-8 h-8 border border-neon-cyan opacity-40 shadow-[0_0_10px_#00ffff]"
             ></motion.div>
          ) : (
            <img src={currentTrack.cover} alt="" className="w-full h-full object-cover opacity-30 grayscale pulse" />
          )}
          <Music size={20} className="text-neon-cyan relative z-10 glitch-anim" />
        </motion.div>
        <div className="overflow-hidden">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="px-1.5 py-0.5 bg-neon-cyan/10 border border-neon-cyan/20 text-[8px] text-neon-cyan font-bold tracking-tighter uppercase pixel-font">NOW_STREAMING</span>
            <span className="text-[10px] text-neon-purple font-mono italic opacity-60">CH_0{currentTrackIndex + 1}</span>
          </div>
          <h3 className="text-sm font-black truncate text-white uppercase tracking-wider italic pixel-font neon-text-cyan">{currentTrack.title}</h3>
          <p className="text-[10px] text-gray-400 truncate uppercase font-mono tracking-widest italic opacity-70">{currentTrack.artist} // SYNC_LOCK</p>
        </div>
      </div>

      {/* Controls & Progress bar */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-8">
          <button onClick={skipBack} className="text-gray-500 hover:text-neon-cyan transition-colors cursor-pointer">
            <SkipBack size={20} fill="currentColor" className="opacity-60" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 bg-neon-cyan rounded-none flex items-center justify-center text-black shadow-[0_0_25px_rgba(0,255,255,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause size={28} fill="black" /> : <Play size={28} fill="black" className="ml-1" />}
          </button>
          <button onClick={skipForward} className="text-gray-500 hover:text-neon-cyan transition-colors cursor-pointer">
            <SkipForward size={20} fill="currentColor" className="opacity-60" />
          </button>
        </div>
        <div className="w-full max-w-lg flex items-center gap-3">
          <span className="text-[9px] font-mono text-gray-500 italic">
            {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ":" + (Math.floor(audioRef.current.currentTime % 60)).toString().padStart(2, '0') : "0:00"}
          </span>
          <div className="flex-1 h-1 bg-white/5 border border-white/10 overflow-hidden relative rounded-none">
            <motion.div 
               className="bg-neon-cyan h-full shadow-[0_0_15px_#00ffff]"
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               transition={{ duration: 0.1 }}
            />
          </div>
          <span className="text-[9px] font-mono text-gray-500 italic">
            {audioRef.current?.duration ? Math.floor(audioRef.current.duration / 60) + ":" + (Math.floor(audioRef.current.duration % 60)).toString().padStart(2, '0') : "0:00"}
          </span>
        </div>
      </div>

      {/* Volume / Extra Info */}
      <div className="w-[320px] flex justify-end items-center gap-6">
        <div className="flex items-center gap-3 bg-black/40 px-3 py-1.5 border border-white/5 relative group cursor-pointer"
             onClick={(e) => {
               const rect = e.currentTarget.getBoundingClientRect();
               const x = e.clientX - rect.left - 40; // adjusting for icon space
               setVolume(Math.min(1, Math.max(0, x / 80)));
             }}>
          <Volume2 className="w-4 h-4 text-gray-500" />
          <div className="w-20 h-1 bg-white/10 relative overflow-hidden rounded-none">
            <div className="bg-neon-purple h-full shadow-[0_0_5px_#ff00ff]" style={{ width: `${volume * 100}%` }}></div>
          </div>
        </div>
        
        <motion.div 
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="flex flex-col items-end"
        >
          <span className="text-[8px] text-neon-purple font-mono uppercase tracking-[0.2em] font-bold">SIGNAL_STRENGTH</span>
          <div className="flex gap-0.5 mt-0.5">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`w-1 h-2 ${i <= 4 ? 'bg-neon-purple shadow-[0_0_2px_#ff00ff]' : 'bg-white/10'}`} />
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

