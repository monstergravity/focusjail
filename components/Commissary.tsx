
import React, { useState } from 'react';
import { ShoppingCart, Lock, Check, Info, Gem } from 'lucide-react';
import { ContrabandItem, ItemSlot } from '../types';

interface CommissaryProps {
  inventory: ContrabandItem[];
  diamonds: number;
  onBuy: (item: ContrabandItem) => void;
  onEquip: (item: ContrabandItem) => void;
}

const Commissary: React.FC<CommissaryProps> = ({ inventory, diamonds, onBuy, onEquip }) => {
  const [activeTab, setActiveTab] = useState<'FURNITURE' | 'CLOTHING' | 'PETS'>('FURNITURE');

  const categories: Record<string, ItemSlot[]> = {
      'FURNITURE': ['BED', 'TABLE', 'FLOOR', 'WALL', 'WINDOW', 'DECOR'],
      'CLOTHING': ['OUTFIT', 'HEAD', 'FACE'],
      'PETS': ['PET']
  };

  const filteredItems = inventory.filter(item => 
      item.slot && categories[activeTab].includes(item.slot)
  );

  return (
    <div className="bg-slate-800 border-4 border-slate-700 p-6 rounded-sm min-h-[600px]">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-8 border-b border-slate-700 pb-4">
          <div className="flex items-center gap-3">
              <ShoppingCart className="text-orange-500" size={32} />
              <div>
                  <h2 className="text-3xl text-slate-100 font-bold uppercase tracking-widest leading-none">The Commissary</h2>
                  <p className="text-xs text-slate-500 uppercase mt-1">Spend your hard-earned gems</p>
              </div>
          </div>
          <div className="bg-slate-900 border border-slate-600 px-4 py-2 flex items-center gap-2 rounded">
              <span className="text-slate-400 text-xs font-bold uppercase">Balance:</span>
              <span className="text-blue-400 font-mono text-xl font-bold">{diamonds}</span>
              <Gem size={16} className="text-blue-400" />
          </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
          {(['FURNITURE', 'CLOTHING', 'PETS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 font-bold uppercase tracking-wider text-sm transition-all border-b-4 ${activeTab === tab ? 'border-orange-500 text-orange-400 bg-slate-900' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
              >
                  {tab}
              </button>
          ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[500px] overflow-y-auto pr-2">
          {filteredItems.map(item => {
              const canAfford = diamonds >= item.price;
              const isLocked = !item.purchased && item.price === 0 && item.unlockCondition; // Free but locked

              return (
                  <div key={item.id} className={`
                      relative bg-slate-900 border-2 p-4 flex flex-col gap-3 transition-all
                      ${item.equipped ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'border-slate-700'}
                      ${!item.purchased && !canAfford && !isLocked ? 'opacity-70' : ''}
                  `}>
                      {/* Equip Indicator */}
                      {item.equipped && (
                          <div className="absolute top-2 right-2 text-green-500 flex items-center gap-1 text-[10px] font-bold uppercase border border-green-900 bg-green-900/20 px-2 py-1 rounded">
                              <Check size={10} /> Equipped
                          </div>
                      )}

                      {/* Header */}
                      <div className="flex items-start justify-between">
                          <div className="text-4xl">{item.icon}</div>
                          <div className="text-right">
                              <div className="text-[10px] text-slate-500 font-bold uppercase">{item.slot}</div>
                              <div className={`font-bold uppercase tracking-wide ${item.rarity === 'LEGENDARY' ? 'text-purple-400' : 'text-slate-200'}`}>
                                  {item.name}
                              </div>
                          </div>
                      </div>

                      {/* Desc */}
                      <p className="text-xs text-slate-500 font-mono italic leading-tight h-8 overflow-hidden">
                          {item.description}
                      </p>

                      {/* Action */}
                      <div className="mt-auto pt-4 border-t border-slate-800">
                          {item.purchased ? (
                              <button
                                onClick={() => onEquip(item)}
                                className={`w-full py-2 font-bold uppercase text-xs tracking-widest transition-colors ${item.equipped ? 'bg-green-900 text-green-400 cursor-default' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}
                              >
                                  {item.equipped ? 'Equipped' : 'Equip Item'}
                              </button>
                          ) : isLocked ? (
                               <div className="w-full py-2 bg-slate-950 border border-red-900 text-red-700 text-center font-bold uppercase text-[10px] flex flex-col items-center">
                                   <Lock size={12} className="mb-1" />
                                   <span>{item.unlockCondition}</span>
                               </div>
                          ) : (
                              <button
                                onClick={() => onBuy(item)}
                                disabled={!canAfford}
                                className={`w-full py-2 flex items-center justify-center gap-2 font-bold uppercase text-xs tracking-widest transition-colors ${canAfford ? 'bg-orange-700 hover:bg-orange-600 text-white' : 'bg-slate-800 text-slate-600 cursor-not-allowed'}`}
                              >
                                  <span>Buy</span>
                                  <span className="flex items-center gap-0.5">
                                    {item.price} <Gem size={10} />
                                  </span>
                              </button>
                          )}
                      </div>
                  </div>
              );
          })}
      </div>

    </div>
  );
};

export default Commissary;
