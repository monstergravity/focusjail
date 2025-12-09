
import React, { useRef, useEffect } from 'react';
import PixelAvatar from './PixelAvatar';
import { Cellmate, ContrabandItem } from '../types';
import { Pickaxe, AlertTriangle, ArrowRight } from 'lucide-react';

interface TunnelViewProps {
  currentMeters: number;
  targetMeters: number;
  cellmates: Cellmate[];
  equippedItems: ContrabandItem[];
  isRusty: boolean;
}

const TunnelView: React.FC<TunnelViewProps> = ({ currentMeters, targetMeters, cellmates, equippedItems, isRusty }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const totalMeters = targetMeters;
  
  // Calculate relative progress (0-100%)
  const myProgress = Math.min((currentMeters / totalMeters) * 100, 100);

  // Auto-scroll to user position on mount
  useEffect(() => {
      if (containerRef.current) {
          const scrollPos = (containerRef.current.scrollWidth * (myProgress / 100)) - (containerRef.current.clientWidth / 2);
          containerRef.current.scrollLeft = scrollPos;
      }
  }, [myProgress]);

  return (
    <div className="border-4 border-slate-700 bg-[#1a1510] relative rounded-sm overflow-hidden">
      
      {/* Header Info */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-slate-900/80 p-2 flex justify-between items-center border-b border-slate-800 backdrop-blur-sm">
        <div className="flex items-center gap-2">
            <Pickaxe className={isRusty ? "text-red-500" : "text-orange-500"} size={16} />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                Escape Tunnel {isRusty && <span className="text-red-500 ml-2 animate-pulse">(SHOVEL RUSTY - FOCUS REQUIRED)</span>}
            </span>
        </div>
        <div className="text-xs font-mono text-orange-400">
            {Math.floor(currentMeters)}m / {targetMeters}m
        </div>
      </div>

      {/* Scrollable Tunnel Area */}
      <div ref={containerRef} className="overflow-x-auto relative h-48 hide-scrollbar scroll-smooth">
          {/* Very wide container for the tunnel */}
          <div className="w-[300%] h-full relative flex items-center bg-[#282018]">
              
              {/* Tunnel Background / Walls */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" 
                   style={{ 
                       backgroundImage: 'radial-gradient(#4d3d2e 15%, transparent 16%), radial-gradient(#4d3d2e 15%, transparent 16%)', 
                       backgroundSize: '20px 20px', 
                       backgroundPosition: '0 0, 10px 10px' 
                   }}>
              </div>
              
              {/* Rock Obstacles (Decorations) */}
              {[...Array(10)].map((_, i) => (
                  <div key={i} className="absolute bg-[#1a1510] rounded-sm" 
                       style={{ 
                           left: `${10 + Math.random() * 80}%`, 
                           top: `${Math.random() > 0.5 ? '10%' : '80%'}`, 
                           width: `${20 + Math.random() * 40}px`, 
                           height: `${10 + Math.random() * 20}px`,
                           opacity: 0.5
                       }}>
                  </div>
              ))}

              {/* Start Line */}
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-slate-800 flex items-center justify-center border-r-4 border-slate-700 z-10">
                  <span className="text-xs text-slate-500 font-bold -rotate-90 whitespace-nowrap">CELL BLOCK</span>
              </div>

              {/* Finish Line */}
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-green-900/30 flex items-center justify-center border-l-4 border-green-700 z-10">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 opacity-80 blur-md animate-pulse"></div>
                    <span className="text-xs text-green-400 font-bold whitespace-nowrap">FREEDOM</span>
                  </div>
              </div>

              {/* My Avatar */}
              <div 
                className="absolute top-1/2 -translate-y-1/2 z-20 transition-all duration-1000 ease-out"
                style={{ left: `calc(${myProgress}% + 40px)` }}
              >
                 <div className="relative">
                     {/* Label */}
                     <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-[10px] px-2 py-0.5 rounded font-bold whitespace-nowrap shadow-lg">
                        YOU ({Math.floor(currentMeters)}m)
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-orange-600 rotate-45"></div>
                     </div>
                     
                     <div className="w-16 h-16 scale-x-[-1]"> {/* Flip to face right */}
                         <PixelAvatar phase={isRusty ? 'idle' : 'digging'} equippedItems={equippedItems} />
                     </div>
                 </div>
              </div>

              {/* Cellmates */}
              {cellmates.map((mate, idx) => {
                  // Simulate mate progress (randomized for demo or based on real data if available)
                  const mateProgress = Math.min(((currentMeters * (0.8 + (idx * 0.1))) / totalMeters) * 100, 95); 
                  
                  return (
                    <div 
                        key={mate.id}
                        className="absolute top-1/2 -translate-y-1/2 z-10 opacity-70 grayscale-[0.5]"
                        style={{ left: `calc(${mateProgress}% + 40px)`, marginTop: `${(idx % 2 === 0 ? -30 : 30)}px` }}
                    >
                        <div className="relative group">
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-700 text-slate-300 text-[9px] px-2 py-0.5 rounded font-bold whitespace-nowrap hidden group-hover:block">
                                {mate.name}
                            </div>
                            <div className="w-12 h-12 scale-x-[-1]">
                                <PixelAvatar phase="digging" equippedItems={[]} /> {/* Basic avatar for mates */}
                            </div>
                        </div>
                    </div>
                  );
              })}

              {/* Progress Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-black/30 -z-10"></div>
          </div>
      </div>
      
      {/* Footer / Tip */}
      <div className="bg-slate-900/90 p-2 text-[10px] text-slate-500 font-mono flex items-center gap-2">
         <ArrowRight size={12} />
         <span>DIGGING SPEED: 1 METER / 1 MINUTE FOCUS. KEEP DIGGING.</span>
      </div>
    </div>
  );
};

export default TunnelView;
