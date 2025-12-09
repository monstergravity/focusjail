
import React, { useState, useEffect, useRef } from 'react';
import { Radio, Volume2, VolumeX, Activity, Music, Zap, Minimize2, Maximize2 } from 'lucide-react';

const CellRadio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [channel, setChannel] = useState<'FOCUS' | 'FUNKY'>('FOCUS');
  const [isMinimized, setIsMinimized] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const brownNoiseNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  
  // Sequencer Refs
  const isPlayingRef = useRef(false);
  const nextNoteTimeRef = useRef(0);
  const timerIDRef = useRef<number | null>(null);
  const currentStepRef = useRef(0);

  // Initialize Audio Context
  const initAudio = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  // --- BROWN NOISE ENGINE ---
  const createBrownNoise = () => {
    if (!audioContextRef.current) return null;
    const bufferSize = audioContextRef.current.sampleRate * 2; 
    const buffer = audioContextRef.current.createBuffer(1, bufferSize, audioContextRef.current.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5; 
    }
    return buffer;
  };

  const startBrownNoise = () => {
    if (!audioContextRef.current || !gainNodeRef.current) return;
    const buffer = createBrownNoise();
    if (!buffer) return;

    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(gainNodeRef.current);
    brownNoiseNodeRef.current = source;
    source.start();
  };

  // --- FUNKY MUSIC ENGINE (Mr. Bean / Zootopia Vibe) ---
  // Simple Procedural Pizzicato Sequencer
  const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C Major Pentatonic
  const bassNotes = [130.81, 196.00]; // C3, G3

  const playNote = (freq: number, time: number, duration: number, type: 'melody' | 'bass' = 'melody') => {
    if (!audioContextRef.current || !gainNodeRef.current) return;
    
    const osc = audioContextRef.current.createOscillator();
    const noteGain = audioContextRef.current.createGain();
    
    osc.type = type === 'bass' ? 'triangle' : 'sine'; // Sine sounds more like a gentle pluck/whistle
    osc.frequency.value = freq;

    // Envelope for "Pizzicato" feel (Short, plucky)
    noteGain.gain.setValueAtTime(0, time);
    noteGain.gain.linearRampToValueAtTime(type === 'bass' ? 0.3 : 0.2, time + 0.01); // Attack
    noteGain.gain.exponentialRampToValueAtTime(0.001, time + duration); // Decay

    osc.connect(noteGain);
    noteGain.connect(gainNodeRef.current);
    
    osc.start(time);
    osc.stop(time + duration);
  };

  const scheduler = () => {
    // While there are notes that will need to play before the next interval, schedule them and advance the pointer.
    while (nextNoteTimeRef.current < (audioContextRef.current?.currentTime || 0) + 0.1) {
      scheduleNote(currentStepRef.current, nextNoteTimeRef.current);
      nextStep();
    }
    timerIDRef.current = window.setTimeout(scheduler, 25);
  };

  const nextStep = () => {
    const secondsPerBeat = 60.0 / 120; // 120 BPM
    const sixteenthNoteTime = 0.25 * secondsPerBeat; // 16th note
    nextNoteTimeRef.current += sixteenthNoteTime;
    currentStepRef.current++;
    if (currentStepRef.current === 16) {
      currentStepRef.current = 0;
    }
  };

  const scheduleNote = (stepIndex: number, time: number) => {
    // Bassline (Simple walking)
    if (stepIndex % 4 === 0) {
        const bassNote = bassNotes[Math.floor(Math.random() * bassNotes.length)];
        playNote(bassNote, time, 0.3, 'bass');
    }

    // Melody (Randomized Staccato)
    // Play on random 16th notes to sound playful
    if (Math.random() > 0.4) { 
       const note = notes[Math.floor(Math.random() * notes.length)];
       // Sometimes play higher octave
       const finalNote = Math.random() > 0.8 ? note * 2 : note;
       playNote(finalNote, time, 0.15, 'melody');
    }
  };

  const startFunkyMusic = () => {
    if (!audioContextRef.current) return;
    currentStepRef.current = 0;
    nextNoteTimeRef.current = audioContextRef.current.currentTime + 0.1;
    scheduler();
  };

  const stopAudio = () => {
    // Stop Brown Noise
    if (brownNoiseNodeRef.current) {
      brownNoiseNodeRef.current.stop();
      brownNoiseNodeRef.current = null;
    }
    // Stop Sequencer
    if (timerIDRef.current) {
      window.clearTimeout(timerIDRef.current);
      timerIDRef.current = null;
    }
  };

  const togglePlayback = () => {
    initAudio();
    if (!audioContextRef.current) return;

    // Create Main Gain Node if not exists
    if (!gainNodeRef.current) {
        const gainNode = audioContextRef.current.createGain();
        gainNode.gain.value = volume;
        gainNode.connect(audioContextRef.current.destination);
        gainNodeRef.current = gainNode;
    }

    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
      isPlayingRef.current = false;
    } else {
      setIsPlaying(true);
      isPlayingRef.current = true;
      if (channel === 'FOCUS') startBrownNoise();
      else startFunkyMusic();
    }
  };

  // Switch Channels live
  useEffect(() => {
    if (isPlaying) {
        stopAudio();
        if (channel === 'FOCUS') startBrownNoise();
        else startFunkyMusic();
    }
  }, [channel]);

  // Handle Volume
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = newVol;
    }
  };

  // Cleanup
  useEffect(() => {
    return () => stopAudio();
  }, []);

  if (isMinimized) {
      return (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-10 fade-in duration-500">
             <button 
                onClick={() => setIsMinimized(false)}
                className={`
                    w-12 h-12 rounded-full border-4 shadow-xl flex items-center justify-center transition-all hover:scale-110
                    ${isPlaying ? 'bg-orange-500 border-slate-900 text-slate-900 animate-bounce' : 'bg-slate-800 border-slate-600 text-slate-400'}
                `}
             >
                <Music size={20} />
             </button>
        </div>
      );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-[280px] w-full animate-in slide-in-from-bottom-10 fade-in duration-500">
        <div className="bg-slate-900 border-4 border-slate-700 rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden">
            
            {/* Header / Tape Window */}
            <div className="bg-slate-800 p-3 border-b-4 border-slate-700 relative">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2 text-slate-400">
                        <Radio size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Walkman v1.0</span>
                    </div>
                    <button onClick={() => setIsMinimized(true)} className="text-slate-500 hover:text-white">
                        <Minimize2 size={14} />
                    </button>
                </div>

                {/* Animated Cassette Window */}
                <div className="bg-black border-2 border-slate-600 h-16 rounded-sm relative overflow-hidden flex items-center justify-center">
                    {isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-30">
                            <div className={`w-8 h-8 border-4 border-slate-500 rounded-full ${isPlaying ? 'animate-spin' : ''}`} style={{animationDuration: '2s'}}></div>
                            <div className={`w-8 h-8 border-4 border-slate-500 rounded-full ${isPlaying ? 'animate-spin' : ''}`} style={{animationDuration: '2s'}}></div>
                        </div>
                    )}
                    <div className="z-10 text-xs font-mono font-bold text-orange-400 bg-black/80 px-2 py-1 border border-orange-900/50">
                        {channel === 'FOCUS' ? 'BROWN NOISE' : 'FUNKY MODE'}
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="p-4 bg-slate-900 space-y-4">
                
                {/* Channel Switch */}
                <div className="flex bg-slate-800 rounded p-1 border border-slate-700">
                    <button 
                        onClick={() => setChannel('FOCUS')}
                        className={`flex-1 py-1 text-[10px] font-bold uppercase rounded flex items-center justify-center gap-1 transition-all ${channel === 'FOCUS' ? 'bg-slate-700 text-blue-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        <Zap size={10} /> Focus
                    </button>
                    <button 
                        onClick={() => setChannel('FUNKY')}
                        className={`flex-1 py-1 text-[10px] font-bold uppercase rounded flex items-center justify-center gap-1 transition-all ${channel === 'FUNKY' ? 'bg-orange-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        <Music size={10} /> Funky
                    </button>
                </div>

                {/* Play/Vol */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={togglePlayback}
                        className={`
                            w-12 h-12 rounded-full flex items-center justify-center border-b-4 transition-all active:border-b-0 active:translate-y-1
                            ${isPlaying 
                            ? 'bg-green-600 border-green-800 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' 
                            : 'bg-slate-700 border-slate-900 text-slate-400 hover:bg-slate-600 hover:text-white'}
                        `}
                    >
                        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
                    </button>

                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="flex-1 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
                    />
                </div>
            </div>
        </div>
    </div>
  );
};

export default CellRadio;
