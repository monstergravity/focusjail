
import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, Lock, Unlock, Users, Plus, Minus, Battery, BatteryLow, BatteryMedium, BatteryFull } from 'lucide-react';
import { InmateLevel, ContrabandItem } from '../types';
import PixelAvatar, { TimerPhase } from './PixelAvatar';

interface FocusTimerProps {
  level: InmateLevel;
  onComplete: (minutes: number) => void;
  cellmateCount?: number;
  equippedItems: ContrabandItem[];
}

type EnergyLevel = 'LOW' | 'MEDIUM' | 'HIGH' | null;

const FocusTimer: React.FC<FocusTimerProps> = ({ level, onComplete, cellmateCount = 0, equippedItems }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // Default 25 min
  const [isActive, setIsActive] = useState(false);
  const [initialTime, setInitialTime] = useState(25 * 60);
  const [isVictory, setIsVictory] = useState(false);
  const [showPleaDeal, setShowPleaDeal] = useState(false);

  // Determine timer duration based on level
  useEffect(() => {
    let duration = 25 * 60;
    if (level === InmateLevel.NEW_INMATE) duration = 15 * 60;
    else if (level === InmateLevel.REFORM_STUDENT) duration = 30 * 60;
    else if (level === InmateLevel.MODEL_CITIZEN) duration = 60 * 60;
    
    setTimeLeft(duration);
    setInitialTime(duration);
    setIsActive(false);
    setIsVictory(false);
  }, [level]);

  useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsVictory(true);
      onComplete(initialTime / 60);
      
      // Reset after celebration
      setTimeout(() => {
        setIsVictory(false);
        setTimeLeft(initialTime);
      }, 5000);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, initialTime, onComplete]);

  // Request Notification Permission on start
  useEffect(() => {
    if (isActive && "Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
    }
  }, [isActive]);

  // Send Notification on complete
  useEffect(() => {
      if (isVictory && "Notification" in window && Notification.permission === "granted") {
          new Notification("SENTENCE SERVED!", {
              body: "You have earned your freedom for this session. Good work, inmate.",
              icon: "/favicon.ico" // Placeholder
          });
      }
  }, [isVictory]);

  const handleStartRequest = () => {
    if (isActive) {
      setIsActive(false); // Pause
    } else {
      setShowPleaDeal(true); // Open Energy Check
    }
  };

  const confirmStart = (energy: EnergyLevel) => {
    setShowPleaDeal(false);
    
    // Plea Deal Logic: Adjust time based on energy
    if (energy === 'LOW') {
      const probationTime = 5 * 60;
      setTimeLeft(probationTime);
      setInitialTime(probationTime);
    } else if (energy === 'HIGH') {
      if (initialTime < 45 * 60) {
         const boosted = Math.floor(initialTime * 1.5);
         setTimeLeft(boosted);
         setInitialTime(boosted);
      }
    }

    setIsActive(true);
    setIsVictory(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsVictory(false);
    setTimeLeft(initialTime);
  };

  const adjustTime = (minutes: number) => {
    if (isActive) return;
    const newTime = Math.max(60, Math.min(180 * 60, timeLeft + minutes * 60)); // Min 1 min, Max 3 hours
    setTimeLeft(newTime);
    setInitialTime(newTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Determine Timer Phase & Avatar State
  const progressPercent = ((initialTime - timeLeft) / initialTime) * 100;
  
  let phase: TimerPhase = 'idle';
  if (isVictory) {
      phase = 'victory';
  } else if (!isActive) {
      phase = timeLeft < initialTime ? 'paused' : 'idle';
  } else {
      // Active Phases
      if (progressPercent < 50) phase = 'early';
      else if (progressPercent < 85) phase = 'mid'; // Started sweating
      else phase = 'late'; // Panic mode
  }

  const getProgressColor = () => {
      if (isVictory) return 'bg-green-500';
      if (phase === 'late') return 'bg-red-600 animate-pulse';
      if (phase === 'mid') return 'bg-orange-500';
      return 'bg-orange-600';
  };

  return (
    <div className={`bg-slate-800 border-4 border-slate-700 p-8 md:p-16 rounded-sm relative overflow-hidden flex flex-col items-center transition-colors duration-500 shadow-2xl ${phase === 'late' ? 'shadow-[inset_0_0_50px_rgba(220,38,38,0.3)] border-red-900' : ''}`}>
      {/* Jail Bars Overlay Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10" 
           style={{ backgroundImage: 'linear-gradient(90deg, transparent 90%, #000 90%)', backgroundSize: '40px 100%' }}>
      </div>

      <div className="relative z-10 text-center w-full flex flex-col items-center">
        <h2 className={`text-3xl md:text-4xl mb-6 font-bold uppercase tracking-[0.2em] transition-colors ${phase === 'late' ? 'text-red-500 animate-pulse' : 'text-orange-500'}`}>
          {phase === 'late' ? "SENTENCE ENDING!" : "Sentence Duration"}
        </h2>
        
        <div className="relative inline-block mt-4">
            <PixelAvatar 
                phase={phase} 
                equippedItems={equippedItems} 
                className="w-40 h-40 md:w-56 md:h-56 mx-auto mb-8"
            />
            
            {cellmateCount > 0 && isActive && (
                <div className="absolute -right-8 top-0 bg-green-800 text-green-200 border border-green-600 text-sm px-3 py-1 rounded-full flex items-center gap-2 animate-pulse shadow-lg z-20">
                    <Users size={14} />
                    <span className="font-bold">+{cellmateCount}</span>
                </div>
            )}
        </div>
        
        {/* TIMER CONTROLS */}
        <div className="flex items-center justify-center w-full gap-4 md:gap-12 mb-10 mt-6">
             {/* Decrease Button */}
             <button 
                onClick={() => adjustTime(-5)}
                disabled={isActive || isVictory}
                className={`
                    shrink-0 p-2 md:p-4 rounded-full border-4 border-slate-700 transition-all hover:scale-110 z-20
                    ${isActive || isVictory ? 'opacity-0 pointer-events-none' : 'text-slate-400 hover:text-orange-500 hover:border-orange-500'}
                `}
                aria-label="Decrease time"
             >
                <Minus className="w-6 h-6 md:w-8 md:h-8" />
             </button>

            {/* Timer Display */}
            <div className={`text-6xl sm:text-7xl md:text-9xl font-bold font-mono tracking-tighter transition-colors select-none drop-shadow-xl ${isActive ? 'text-white' : 'text-slate-500'} ${phase === 'late' ? 'text-red-400' : ''}`}>
              {formatTime(timeLeft)}
            </div>

            {/* Increase Button */}
             <button 
                onClick={() => adjustTime(5)}
                disabled={isActive || isVictory}
                 className={`
                    shrink-0 p-2 md:p-4 rounded-full border-4 border-slate-700 transition-all hover:scale-110 z-20
                    ${isActive || isVictory ? 'opacity-0 pointer-events-none' : 'text-slate-400 hover:text-orange-500 hover:border-orange-500'}
                `}
                aria-label="Increase time"
             >
                <Plus className="w-6 h-6 md:w-8 md:h-8" />
             </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-6 md:h-8 bg-slate-900 border-2 border-slate-600 mb-12 rounded-full overflow-hidden relative shadow-inner">
          <div 
            className={`h-full transition-all duration-1000 ease-linear ${getProgressColor()}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex justify-center gap-6">
          <button
            onClick={handleStartRequest}
            className={`
              flex items-center gap-3 px-10 py-5 text-2xl md:text-3xl font-bold uppercase tracking-wider
              border-b-8 active:border-b-0 active:translate-y-2 transition-all rounded-sm shadow-xl
              ${isActive 
                ? 'bg-red-900 border-red-950 text-red-100 hover:bg-red-800' 
                : 'bg-orange-600 border-orange-900 text-white hover:bg-orange-500 hover:scale-105'}
            `}
          >
            {isActive ? <><Pause size={32}/> Pause</> : <><Play size={32}/> Serve Time</>}
          </button>
          
          <button
            onClick={resetTimer}
            className="px-8 py-5 bg-slate-700 border-b-8 border-slate-900 text-slate-300 hover:bg-slate-600 hover:text-white active:border-b-0 active:translate-y-2 transition-all rounded-sm shadow-xl"
          >
            <Square size={32} />
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3 text-slate-400 text-base md:text-lg">
          {isActive ? <Lock size={20} className={phase === 'late' ? "text-red-500 animate-ping" : "text-red-500"} /> : <Unlock size={20} />}
          <span className="font-mono tracking-wide">
             {isVictory ? "SENTENCE SERVED! FREEDOM EARNED!" : isActive ? (cellmateCount > 0 ? `SYNCED FOCUS: ${cellmateCount} ALLIES` : "CELL LOCKED - DO NOT LEAVE") : "CELL UNLOCKED - IDLE"}
          </span>
        </div>
      </div>

      {/* PLEA DEAL MODAL */}
      {showPleaDeal && (
        <div className="absolute inset-0 z-50 bg-slate-900/95 flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in-95">
             <h3 className="text-3xl font-bold uppercase text-white mb-2">The Plea Deal</h3>
             <p className="text-slate-400 mb-8 max-w-md">"How's your mental battery, inmate? Be honest. I can cut your sentence if you're struggling."</p>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-lg">
                <button 
                  onClick={() => confirmStart('LOW')}
                  className="bg-slate-800 border-2 border-slate-600 p-6 rounded hover:bg-green-900/30 hover:border-green-500 transition-all group flex flex-col items-center gap-3"
                >
                    <BatteryLow className="text-red-500 group-hover:scale-110 transition-transform" size={32} />
                    <div className="text-slate-200 font-bold uppercase">Low Energy</div>
                    <div className="text-xs text-green-400">Deal: 5 Mins</div>
                </button>

                <button 
                  onClick={() => confirmStart('MEDIUM')}
                  className="bg-slate-800 border-2 border-slate-600 p-6 rounded hover:bg-yellow-900/30 hover:border-yellow-500 transition-all group flex flex-col items-center gap-3"
                >
                    <BatteryMedium className="text-yellow-500 group-hover:scale-110 transition-transform" size={32} />
                    <div className="text-slate-200 font-bold uppercase">Medium</div>
                    <div className="text-xs text-yellow-400">Standard Time</div>
                </button>

                <button 
                  onClick={() => confirmStart('HIGH')}
                  className="bg-slate-800 border-2 border-slate-600 p-6 rounded hover:bg-orange-900/30 hover:border-orange-500 transition-all group flex flex-col items-center gap-3"
                >
                    <BatteryFull className="text-green-500 group-hover:scale-110 transition-transform" size={32} />
                    <div className="text-slate-200 font-bold uppercase">High Energy</div>
                    <div className="text-xs text-orange-400">Hyperfocus Boost</div>
                </button>
             </div>

             <button 
                onClick={() => setShowPleaDeal(false)} 
                className="mt-8 text-slate-500 hover:text-white underline"
             >
                Cancel Plea
             </button>
        </div>
      )}
    </div>
  );
};

export default FocusTimer;
