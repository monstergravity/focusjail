import React from 'react';
import { Shield, Check, Star } from 'lucide-react';
import { InmateLevel } from '../types';

interface PromotionModalProps {
  level: InmateLevel;
  onClose: () => void;
}

const PromotionModal: React.FC<PromotionModalProps> = ({ level, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative z-10 bg-slate-800 border-4 border-slate-600 p-1 max-w-md w-full animate-in zoom-in-95 duration-300">
        <div className="border-2 border-dashed border-orange-500/50 p-6 flex flex-col items-center text-center">
            
            <div className="mb-4 relative">
                <div className="absolute inset-0 bg-orange-500 blur-xl opacity-20 animate-pulse"></div>
                <Shield size={64} className="text-orange-500 relative z-10" />
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-black p-1 rounded-full border-2 border-slate-900">
                    <Check size={16} strokeWidth={4} />
                </div>
            </div>

            <h2 className="text-3xl font-bold text-white uppercase tracking-widest mb-1">
                Status Upgraded
            </h2>
            <div className="h-1 w-24 bg-orange-600 mb-6"></div>

            <p className="text-slate-400 font-mono mb-6">
                WARDEN NOTIFICATION: <br/>
                Your consistent focus has been noted. You have been promoted to:
            </p>

            <div className="bg-slate-900 border-2 border-orange-500/50 px-8 py-4 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>
                <span className="text-2xl font-bold text-orange-400 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(251,146,60,0.5)]">
                    {level}
                </span>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>
            </div>

            <div className="space-y-2 text-sm text-slate-500 font-mono mb-8">
                <div className="flex items-center gap-2 justify-center">
                    <Star size={12} className="text-yellow-500" />
                    <span>Increased Trust Level</span>
                </div>
                <div className="flex items-center gap-2 justify-center">
                    <Star size={12} className="text-yellow-500" />
                    <span>Access to Advanced Tasks</span>
                </div>
            </div>

            <button
                onClick={onClose}
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold uppercase tracking-widest border-b-4 border-orange-800 active:border-b-0 active:translate-y-1 transition-all"
            >
                Accept New Rank
            </button>
        </div>
      </div>
    </div>
  );
};

export default PromotionModal;