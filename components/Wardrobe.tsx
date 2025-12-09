
import React, { useState } from 'react';
import { Shirt, User, Dog, Glasses, Crown, Lock } from 'lucide-react';
import { ContrabandItem, ItemSlot } from '../types';
import PixelAvatar from './PixelAvatar';

interface WardrobeProps {
  inventory: ContrabandItem[];
  onToggleEquip: (item: ContrabandItem) => void;
}

const Wardrobe: React.FC<WardrobeProps> = ({ inventory, onToggleEquip }) => {
  const [activeSlot, setActiveSlot] = useState<ItemSlot>('OUTFIT');

  const slots: { id: ItemSlot; label: string; icon: React.ElementType }[] = [
    { id: 'OUTFIT', label: 'Uniforms', icon: Shirt },
    { id: 'HEAD', label: 'Headgear', icon: Crown },
    { id: 'FACE', label: 'Face', icon: Glasses },
    { id: 'PET', label: 'Companions', icon: Dog },
  ];

  const filteredItems = inventory.filter(item => item.slot === activeSlot);
  const equippedItems = inventory.filter(item => item.equipped);

  return (
    <div className="bg-slate-800 border-4 border-slate-700 rounded-sm p-6 grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[600px]">
      
      {/* Left Column: Avatar Preview */}
      <div className="bg-slate-900 border-2 border-slate-600 p-6 flex flex-col items-center justify-center relative shadow-inner">
        <h3 className="text-slate-500 font-bold uppercase tracking-widest mb-8">Inmate Preview</h3>
        
        <div className="w-64 h-64">
             <PixelAvatar phase="idle" equippedItems={equippedItems} className="w-full h-full" />
        </div>

        <div className="mt-8 text-center">
            <div className="text-xs text-slate-500 uppercase">Current Loadout</div>
            <div className="flex gap-2 justify-center mt-2 flex-wrap">
                {equippedItems.length === 0 && <span className="text-slate-600 italic text-xs">Standard Issue</span>}
                {equippedItems.map(i => (
                    <span key={i.id} className="text-[10px] bg-slate-800 px-2 py-1 rounded border border-slate-600 text-orange-400 font-bold uppercase">
                        {i.name}
                    </span>
                ))}
            </div>
        </div>
      </div>

      {/* Right Column: Inventory Grid */}
      <div className="md:col-span-2 flex flex-col">
        {/* Slot Tabs */}
        <div className="flex gap-2 mb-6 border-b border-slate-700 pb-4 overflow-x-auto">
            {slots.map(slot => (
                <button
                    key={slot.id}
                    onClick={() => setActiveSlot(slot.id)}
                    className={`
                        flex items-center gap-2 px-4 py-2 rounded-t-sm font-bold uppercase text-sm transition-all
                        ${activeSlot === slot.id 
                            ? 'bg-orange-600 text-white shadow-lg' 
                            : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}
                    `}
                >
                    <slot.icon size={16} />
                    {slot.label}
                </button>
            ))}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 overflow-y-auto max-h-[500px] p-1">
             {filteredItems.length === 0 ? (
                 <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-600 border-2 border-dashed border-slate-700 rounded-lg">
                    <Lock size={32} className="mb-4 opacity-50" />
                    <p className="font-mono text-sm uppercase">No items in this slot.</p>
                    <p className="text-xs">Focus more to find contraband.</p>
                 </div>
             ) : (
                 filteredItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => onToggleEquip(item)}
                        className={`
                            relative aspect-square border-4 p-4 flex flex-col items-center justify-between transition-all group
                            ${item.equipped 
                                ? 'border-green-500 bg-green-900/20' 
                                : 'border-slate-600 bg-slate-800 hover:border-orange-500 hover:scale-105'}
                        `}
                    >
                        {item.equipped && (
                            <div className="absolute top-2 right-2 w-3 h-3 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                        )}
                        
                        <div className="text-4xl filter drop-shadow-md group-hover:scale-110 transition-transform">
                            {item.icon}
                        </div>
                        
                        <div className="text-center">
                            <div className={`text-[10px] font-bold uppercase truncate w-full ${item.rarity === 'LEGENDARY' ? 'text-purple-400' : 'text-slate-300'}`}>
                                {item.name}
                            </div>
                            <div className="text-[9px] text-slate-500 font-mono mt-1">
                                {item.equipped ? 'EQUIPPED' : 'EQUIP'}
                            </div>
                        </div>
                    </button>
                 ))
             )}
        </div>
      </div>

    </div>
  );
};

export default Wardrobe;
