
import React, { useState, useEffect } from 'react';
import PixelAvatar from './PixelAvatar';
import { Check, Gem } from 'lucide-react';

interface WardenEncounterProps {
  isOpen: boolean;
  onClose: () => void;
  isFocusing: boolean;
  diamonds: number;
  onBribe: () => void;
  onBonus: () => void;
  onPunish: () => string; // Returns the punishment description
}

const WardenEncounter: React.FC<WardenEncounterProps> = ({ isOpen, onClose, isFocusing, diamonds, onBribe, onBonus, onPunish }) => {
  if (!isOpen) return null;

  const [stage, setStage] = useState<'ENTRANCE' | 'INTERACTION' | 'LEAVING'>('ENTRANCE');
  const [dialogue, setDialogue] = useState("");
  const [bonusClaimed, setBonusClaimed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStage('ENTRANCE');
      setBonusClaimed(false);
      setTimeout(() => setStage('INTERACTION'), 2000); // Flashlight effect duration
    }
  }, [isOpen]);

  useEffect(() => {
    if (stage === 'INTERACTION') {
      if (isFocusing) {
        setDialogue("Well, well. Actually working for once? Keep it up, inmate. I'm dropping some contraband.");
      } else {
        setDialogue("Caught you slacking! My flashlight found you napping. You want to keep your record clean? It'll cost you.");
      }
    }
  }, [stage, isFocusing]);

  const handleClose = () => {
    setStage('LEAVING');
    setTimeout(onClose, 500);
  };

  const handleBribe = () => {
    onBribe();
    setDialogue("Wise choice. Consider this your 'Weekend Pass'. I saw nothing.");
    setTimeout(handleClose, 2500);
  };

  const handleClaimBonus = () => {
      onBonus();
      setBonusClaimed(true);
      setDialogue("Don't spend it all in one place. Get back to work.");
      setTimeout(handleClose, 2000);
  };

  const handleIgnore = () => {
      // Risk Logic: 30% Safe, 70% Punished
      const roll = Math.random();
      if (roll < 0.3) {
          // Safe
          setDialogue("You got lucky this time. Get out of my sight.");
          setTimeout(handleClose, 2000);
      } else {
          // Punished
          const punishmentDesc = onPunish();
          setDialogue(`You gambled and lost. ${punishmentDesc}`);
          setTimeout(handleClose, 3500);
      }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-auto">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500" onClick={handleClose}></div>
      
      {/* Flashlight Beam Overlay */}
      {stage === 'ENTRANCE' && (
         <div className="absolute inset-0 pointer-events-none overflow-hidden">
             <div className="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-flashlight blur-xl"></div>
         </div>
      )}

      <div className={`relative z-10 max-w-lg w-full bg-slate-900 border-4 border-slate-700 p-1 shadow-2xl transition-all duration-500 ${stage === 'ENTRANCE' ? 'scale-90 opacity-0' : 'scale-100 opacity-100'}`}>
         
         <div className="border-2 border-slate-600 p-6 flex flex-col items-center text-center relative overflow-hidden">
             {/* Warden Background Stripe */}
             <div className="absolute top-0 left-0 w-full h-24 bg-blue-900/20 -z-10"></div>
             
             <div className="w-32 h-32 mb-4 relative">
                 <PixelAvatar phase="idle" variant="WARDEN" className="w-full h-full" />
             </div>

             <h2 className="text-2xl font-bold text-blue-400 uppercase tracking-widest mb-1">The Warden</h2>
             <div className="text-xs text-blue-600 font-bold uppercase mb-6">Random Shakedown Protocol</div>

             <div className="bg-slate-800 border-l-4 border-blue-500 p-4 mb-8 w-full text-left min-h-[100px] flex items-center">
                 <p className="font-mono text-slate-300 text-lg leading-relaxed w-full">
                    "{dialogue}"
                 </p>
             </div>

             {isFocusing ? (
                 <div className="flex flex-col gap-4 w-full">
                     {!bonusClaimed ? (
                        <button 
                            onClick={handleClaimBonus}
                            className="bg-green-700 hover:bg-green-600 border-b-4 border-green-900 active:border-b-0 active:translate-y-1 text-white py-3 font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                        >
                            <Check size={20} />
                            Claim Good Behavior Bonus (+10 Diamonds)
                        </button>
                     ) : (
                         <div className="bg-green-900/30 text-green-400 p-2 text-center font-bold uppercase border border-green-700">
                             Bonus Claimed
                         </div>
                     )}
                     <button onClick={handleClose} className="text-slate-500 hover:text-white uppercase text-xs font-bold mt-2">
                        Dismiss
                     </button>
                 </div>
             ) : (
                 <div className="grid grid-cols-2 gap-4 w-full">
                     <button 
                        onClick={handleIgnore}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-300 py-3 font-bold uppercase tracking-wider text-xs"
                     >
                        Ignore & Risk It (70% Risk)
                     </button>
                     <button 
                        onClick={handleBribe}
                        disabled={diamonds < 50} 
                        className="bg-orange-700 hover:bg-orange-600 disabled:bg-slate-800 disabled:text-slate-600 text-white py-3 font-bold uppercase tracking-wider text-xs flex flex-col items-center justify-center gap-1 border border-orange-900 active:translate-y-1"
                     >
                        <div className="flex items-center gap-1">
                            <span>Bribe (Weekend Pass)</span>
                        </div>
                        <span className="text-[10px] opacity-70 flex items-center gap-1">
                            <Gem size={10} /> Cost: 50 Diamonds
                        </span>
                     </button>
                 </div>
             )}

             {/* Currency Display */}
             <div className="absolute top-4 right-4 flex items-center gap-1 text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                <Gem size={14} className="text-blue-400" />
                <span className="font-mono text-xs font-bold">{diamonds}</span>
             </div>
         </div>
      </div>
    </div>
  );
};

export default WardenEncounter;
