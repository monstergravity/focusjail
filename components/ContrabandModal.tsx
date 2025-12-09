import React from 'react';
import { Package, X } from 'lucide-react';
import { ContrabandItem } from '../types';

interface ContrabandModalProps {
  item: ContrabandItem;
  onClose: () => void;
}

const ContrabandModal: React.FC<ContrabandModalProps> = ({ item, onClose }) => {
  const getRarityColor = (r: string) => {
    switch (r) {
      case 'LEGENDARY': return 'text-purple-400 border-purple-500 from-purple-900/50';
      case 'RARE': return 'text-blue-400 border-blue-500 from-blue-900/50';
      default: return 'text-slate-300 border-slate-500 from-slate-800/50';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative z-10 w-full max-w-sm animate-in zoom-in-95 duration-300">
        <div className={`
            bg-slate-900 border-4 p-1 relative overflow-hidden
            ${item.rarity === 'LEGENDARY' ? 'border-purple-600 shadow-[0_0_30px_rgba(147,51,234,0.4)]' : 
              item.rarity === 'RARE' ? 'border-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'border-slate-600'}
        `}>
          
          <button onClick={onClose} className="absolute top-2 right-2 text-slate-500 hover:text-white z-20">
            <X size={24} />
          </button>

          <div className={`bg-gradient-to-b ${getRarityColor(item.rarity)} to-slate-900 p-8 flex flex-col items-center text-center`}>
             <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 mb-4 animate-pulse">
                Contraband Found
             </div>

             <div className="text-6xl mb-6 transform hover:scale-110 transition-transform duration-300">
                {item.icon}
             </div>

             <h3 className={`text-2xl font-bold uppercase tracking-wider mb-2 ${
                item.rarity === 'LEGENDARY' ? 'text-purple-400' : 
                item.rarity === 'RARE' ? 'text-blue-400' : 'text-slate-200'
             }`}>
                {item.name}
             </h3>

             <div className={`px-2 py-1 text-[10px] font-bold uppercase border rounded mb-6 ${
                 item.rarity === 'LEGENDARY' ? 'border-purple-800 bg-purple-900/50 text-purple-300' : 
                 item.rarity === 'RARE' ? 'border-blue-800 bg-blue-900/50 text-blue-300' : 'border-slate-700 bg-slate-800 text-slate-400'
             }`}>
                {item.rarity} Item
             </div>

             <p className="text-slate-400 font-mono text-sm italic border-t border-white/10 pt-4 w-full">
                "{item.description}"
             </p>

             <button 
                onClick={onClose}
                className="mt-8 w-full py-3 bg-slate-800 hover:bg-slate-700 border-2 border-slate-600 text-white font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
            >
                <Package size={16} />
                Stash in Cell
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContrabandModal;