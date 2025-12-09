
import React, { useState } from 'react';
import PixelAvatar, { TimerPhase } from './PixelAvatar';
import { RoomState, ContrabandItem } from '../types';

interface CellRoomProps {
  roomState: RoomState;
  equippedItems: ContrabandItem[];
  className?: string;
}

const CellRoom: React.FC<CellRoomProps> = ({ roomState, equippedItems, className }) => {
  const { bedId, tableId, windowId, floorId, wallVisuals, decorVisuals, dirtyness } = roomState;
  const [tempPhase, setTempPhase] = useState<TimerPhase | null>(null);

  const triggerInteraction = (phase: TimerPhase) => {
    setTempPhase(phase);
    setTimeout(() => setTempPhase(null), 2000);
  };

  return (
    <div className={`relative w-full aspect-video bg-[#0f172a] border-4 border-slate-700 rounded-sm overflow-hidden shadow-2xl ${className || ''}`}>
      
      {/* --- SVG SCENE --- */}
      <svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full image-pixelated">
        
        {/* === BASE LAYERS === */}
        {/* Wall Background */}
        <rect x="0" y="0" width="100" height="40" fill="#1e293b" /> 
        
        {/* Floor Base */}
        <rect x="0" y="40" width="100" height="20" fill={floorId === 'floor_swept' ? '#475569' : '#334155'} /> 
        
        {/* Floor Textures */}
        {floorId === 'floor_wood' && (
             <g opacity="0.4">
                 {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map(x => <rect key={x} x={x} y="40" width="9" height="20" fill="#451a03" />)}
             </g>
        )}
        {floorId === 'floor_persian' && (
             <g>
                 <rect x="10" y="42" width="80" height="16" fill="#7f1d1d" />
                 <rect x="12" y="44" width="76" height="12" fill="#991b1b" stroke="#fca5a5" strokeWidth="0.5" strokeDasharray="1 1" />
                 <rect x="20" y="46" width="60" height="8" fill="#7f1d1d" stroke="#fca5a5" strokeWidth="0.5" />
                 <circle cx="50" cy="50" r="3" fill="#fca5a5" opacity="0.5" />
                 <path d="M15 50 L18 47 M15 50 L18 53" stroke="#fca5a5" strokeWidth="0.5" />
                 <path d="M85 50 L82 47 M85 50 L82 53" stroke="#fca5a5" strokeWidth="0.5" />
             </g>
        )}
        {floorId === 'floor_rug' && (
             <rect x="25" y="45" width="50" height="10" fill="#78350f" rx="2" opacity="0.8" />
        )}
        
        {/* Wall Texture (Bricks - Only if not covered by fancy wallpaper/neon) */}
        {!wallVisuals.includes('wall_neon') && (
            <g opacity="0.2" fill="#0f172a">
                <rect x="10" y="10" width="5" height="2" />
                <rect x="60" y="15" width="5" height="2" />
                <rect x="80" y="8" width="5" height="2" />
            </g>
        )}

        {/* --- ZONE C: AMBIENCE (WINDOW) --- */}
        {/* Bars (Default) */}
        {windowId === 'window_bars' && (
             <g>
                <rect x="40" y="5" width="20" height="15" fill="#0f172a" />
                <rect x="44" y="5" width="2" height="15" fill="#334155" />
                <rect x="50" y="5" width="2" height="15" fill="#334155" />
                <rect x="56" y="5" width="2" height="15" fill="#334155" />
             </g>
        )}
        {/* Small Window */}
        {windowId === 'window_small' && (
             <g>
                <rect x="42" y="8" width="16" height="10" fill="#0ea5e9" stroke="#334155" strokeWidth="2" />
                <line x1="50" y1="8" x2="50" y2="18" stroke="#334155" strokeWidth="1" />
                <line x1="42" y1="13" x2="58" y2="13" stroke="#334155" strokeWidth="1" />
             </g>
        )}
        {/* God Rays */}
        {windowId === 'window_rays' && (
             <g>
                <rect x="40" y="5" width="20" height="15" fill="#38bdf8" stroke="#334155" strokeWidth="1" />
                <polygon points="40,20 60,20 80,60 20,60" fill="url(#sunGradient)" className="animate-sun-beams" style={{mixBlendMode: 'overlay'}} />
             </g>
        )}

        {/* --- WALL ITEMS (Multiple) --- */}
        {wallVisuals.map(wallId => (
            <React.Fragment key={wallId}>
                {/* Posters (Left Wall) */}
                {wallId === 'wall_poster' && (
                    <g transform="translate(10, 10)" onClick={() => triggerInteraction('early')} style={{ cursor: 'pointer' }}>
                        <rect x="0" y="0" width="12" height="16" fill="#e2e8f0" transform="rotate(-5)" />
                        {/* Cyberpunk City Sketch */}
                        <rect x="2" y="2" width="8" height="10" fill="#1e293b" transform="rotate(-5)" />
                        <rect x="3" y="4" width="2" height="6" fill="#ec4899" transform="rotate(-5)" />
                        <rect x="6" y="6" width="2" height="4" fill="#3b82f6" transform="rotate(-5)" />
                        <rect x="0" y="0" width="12" height="16" fill="transparent" transform="rotate(-5)" /> {/* Click hit area */}
                    </g>
                )}
                {/* Neon Signs (Right Wall) */}
                {wallId === 'wall_neon' && (
                    <g transform="translate(70, 10)" onClick={() => triggerInteraction('victory')} style={{ cursor: 'pointer' }}>
                        <rect x="-2" y="-6" width="30" height="10" stroke="#d946ef" strokeWidth="0.5" fill="transparent" rx="2" className="animate-pulse" />
                        <text x="0" y="0" fill="#f0abfc" fontSize="6" fontFamily="monospace" fontWeight="bold" style={{filter: 'drop-shadow(0 0 2px #d946ef)'}}>
                            HUSTLE
                        </text>
                    </g>
                )}
                {/* Kobe Tribute (Mid-Left Wall) */}
                {wallId === 'wall_kobe' && (
                    <g transform="translate(25, 8)">
                        {/* Frame */}
                        <rect x="0" y="0" width="14" height="18" fill="#1e293b" stroke="#fbbf24" strokeWidth="1" />
                        {/* Background */}
                        <rect x="1" y="1" width="12" height="16" fill="#111827" />
                        {/* Jersey Base */}
                        <rect x="3" y="10" width="8" height="7" fill="#facc15" /> 
                        {/* Shoulders */}
                        <rect x="2" y="10" width="2" height="3" fill="#facc15" />
                        <rect x="10" y="10" width="2" height="3" fill="#facc15" />
                        {/* Collar/Trim */}
                        <rect x="4" y="10" width="6" height="1" fill="#5b21b6" />
                        {/* Number 24 */}
                        <text x="4" y="15" fontSize="5" fontWeight="bold" fill="#5b21b6" fontFamily="monospace">24</text>
                        {/* Head */}
                        <rect x="5" y="4" width="4" height="6" fill="#854d0e" />
                        {/* Facial Features (Eyes) */}
                        <rect x="5.5" y="6" width="1" height="0.5" fill="#111827" />
                        <rect x="7.5" y="6" width="1" height="0.5" fill="#111827" />
                        {/* Mouth */}
                        <rect x="6" y="8" width="2" height="0.5" fill="#111827" />
                    </g>
                )}
            </React.Fragment>
        ))}

        {/* --- ZONE A: REST (BED) --- */}
        <g transform="translate(5, 32)">
            {bedId === 'bed_mattress' && (
                <g>
                    <rect x="0" y="6" width="22" height="4" fill="#3f3f46" /> {/* Dirty Mattress */}
                    <rect x="2" y="5" width="5" height="2" fill="#52525b" /> {/* Pillow */}
                    <circle cx="10" cy="7" r="1" fill="#18181b" opacity="0.5" /> {/* Stain */}
                </g>
            )}
            {bedId === 'bed_bunk' && (
                <g>
                    <rect x="0" y="0" width="2" height="12" fill="#94a3b8" /> {/* Post */}
                    <rect x="23" y="0" width="2" height="12" fill="#94a3b8" /> {/* Post */}
                    <rect x="2" y="6" width="21" height="2" fill="#475569" /> {/* Frame */}
                    <rect x="2" y="4" width="21" height="2" fill="#94a3b8" opacity="0.5" /> {/* Mattress */}
                    <rect x="3" y="3" width="5" height="2" fill="#f1f5f9" /> {/* Pillow */}
                </g>
            )}
            {bedId === 'bed_duvet' && (
                <g>
                    <rect x="0" y="4" width="25" height="8" fill="#e2e8f0" /> {/* Clean Bed */}
                    <rect x="2" y="5" width="21" height="6" fill="#3b82f6" opacity="0.2" /> {/* Duvet */}
                    <rect x="2" y="3" width="6" height="3" fill="#fff" rx="1" /> {/* Fluffy Pillow */}
                </g>
            )}
            {bedId === 'bed_foam' && (
                <g>
                    <rect x="0" y="5" width="25" height="7" fill="#1e293b" /> {/* Base */}
                    <rect x="0" y="2" width="25" height="3" fill="#fff" /> {/* Foam */}
                    <rect x="2" y="1" width="8" height="3" fill="#f472b6" rx="1" /> {/* Body Pillow */}
                </g>
            )}
            {bedId === 'bed_king' && (
                <g transform="translate(0, -8)">
                    <rect x="0" y="0" width="2" height="18" fill="#78350f" /> {/* Post */}
                    <rect x="23" y="0" width="2" height="18" fill="#78350f" /> {/* Post */}
                    <rect x="0" y="0" width="25" height="2" fill="#78350f" /> {/* Top Canopy */}
                    <path d="M2 2 Q 12 8 23 2" fill="#991b1b" opacity="0.9" /> {/* Curtain */}
                    <rect x="2" y="12" width="21" height="6" fill="#fff" /> {/* Bed */}
                    <rect x="2" y="14" width="21" height="4" fill="#b91c1c" /> {/* Cover */}
                </g>
            )}
        </g>

        {/* --- ZONE B: WORK (TABLE) --- */}
        <g transform="translate(75, 30)">
            {tableId !== 'table_none' && (
                 // Table Base
                 <g>
                     <rect x="0" y="8" width="2" height="12" fill={tableId === 'table_rickety' ? '#78350f' : '#171717'} />
                     <rect x="18" y="8" width="2" height="12" fill={tableId === 'table_rickety' ? '#78350f' : '#171717'} />
                     <rect x="-2" y="6" width="24" height="2" fill={tableId === 'table_rickety' ? '#92400e' : '#262626'} />
                 </g>
            )}
            
            {/* Items on Table (Now handled as Decor or Table visuals) */}
            {tableId === 'table_tv' && (
                <g transform="translate(2, -2)">
                    <rect x="0" y="0" width="10" height="8" fill="#222" />
                    <rect x="1" y="1" width="6" height="6" fill="#111" />
                    <rect x="2" y="2" width="4" height="4" fill="#fff" opacity="0.1" className="animate-pulse" />
                    <rect x="12" y="4" width="6" height="4" fill="#555" /> {/* Console */}
                    <circle cx="16" cy="6" r="1" fill="red" />
                </g>
            )}
            {tableId === 'table_hacker' && (
                <g transform="translate(0, -4)">
                    <rect x="5" y="0" width="10" height="8" fill="#000" stroke="#22c55e" strokeWidth="0.5" />
                    <rect x="0" y="2" width="6" height="6" fill="#000" stroke="#22c55e" strokeWidth="0.5" transform="rotate(-15)" />
                    <rect x="14" y="2" width="6" height="6" fill="#000" stroke="#22c55e" strokeWidth="0.5" transform="rotate(15)" />
                    {/* Falling Code Matrix Effect */}
                    <g>
                        <rect x="6" y="1" width="1" height="1" fill="#22c55e" opacity="0.8">
                           <animate attributeName="y" values="1;7" dur="1s" repeatCount="indefinite" />
                        </rect>
                        <rect x="8" y="1" width="1" height="1" fill="#22c55e" opacity="0.6">
                           <animate attributeName="y" values="1;7" dur="1.5s" repeatCount="indefinite" />
                        </rect>
                        <rect x="10" y="1" width="1" height="1" fill="#22c55e" opacity="0.9">
                           <animate attributeName="y" values="1;7" dur="0.8s" repeatCount="indefinite" />
                        </rect>
                    </g>
                </g>
            )}
        </g>

        {/* --- ZONE E: LIFE (DECOR) - MULTIPLE --- */}
        {decorVisuals.map(decorId => (
            <React.Fragment key={decorId}>
                {/* Radio on Table */}
                {decorId === 'decor_radio' && (
                    <g transform="translate(80, 29)">
                        <rect x="0" y="0" width="8" height="5" fill="#333" />
                        <circle cx="2" cy="2" r="1" fill="#444" />
                        <rect x="5" y="1" width="2" height="3" fill="#666" />
                        {/* Antenna */}
                        <line x1="1" y1="0" x2="0" y2="-3" stroke="#999" strokeWidth="0.5" />
                    </g>
                )}
                {/* Cactus on floor/shelf */}
                {decorId === 'decor_cactus' && (
                     <g transform="translate(90, 20)"> {/* Shelf position */}
                         <rect x="0" y="2" width="8" height="1" fill="#475569" /> {/* Shelf */}
                         <rect x="2" y="-2" width="4" height="4" fill="#b45309" /> {/* Pot */}
                         <rect x="3" y="-6" width="2" height="5" fill="#16a34a" /> {/* Cactus */}
                         <rect x="2" y="-5" width="1" height="1" fill="#16a34a" />
                         <rect x="5" y="-5" width="1" height="1" fill="#16a34a" />
                     </g>
                )}
                {/* Plant on floor */}
                {decorId === 'decor_plant' && (
                     <g transform="translate(65, 36)">
                         <rect x="2" y="6" width="4" height="4" fill="#78350f" /> {/* Pot */}
                         <path d="M4 6 Q 2 2 4 4" stroke="#22c55e" strokeWidth="1" fill="none" />
                         <path d="M4 6 Q 6 2 4 4" stroke="#22c55e" strokeWidth="1" fill="none" />
                         <circle cx="3" cy="3" r="1" fill="#22c55e" />
                         <circle cx="5" cy="3" r="1" fill="#22c55e" />
                     </g>
                )}
                {/* Fish Tank on stand */}
                {decorId === 'decor_tank' && (
                     <g transform="translate(35, 30)">
                         <rect x="0" y="6" width="10" height="14" fill="#334155" /> {/* Stand */}
                         <rect x="0" y="0" width="10" height="6" fill="#0ea5e9" opacity="0.3" stroke="#fff" strokeWidth="0.5" />
                         {/* Animated Fish */}
                         <g>
                            <rect x="2" y="2" width="2" height="1" fill="#f97316">
                                <animate attributeName="x" values="2;6;2" dur="4s" repeatCount="indefinite" />
                            </rect>
                            <rect x="1" y="2.2" width="1" height="0.6" fill="#f97316">
                                <animate attributeName="x" values="1;5;1" dur="4s" repeatCount="indefinite" />
                            </rect>
                         </g>
                         <rect x="1" y="5" width="8" height="1" fill="#fbbf24" opacity="0.6" /> {/* Sand */}
                     </g>
                )}
            </React.Fragment>
        ))}

        {/* --- GRIME OVERLAYS (Progressive) --- */}
        <g opacity="0.8" className="pointer-events-none">
             {dirtyness > 30 && (
                // Level 1: Light Dust
                <g opacity="0.4" fill="#a1a1aa">
                    <circle cx="10" cy="55" r="0.5" />
                    <circle cx="30" cy="50" r="0.5" />
                    <circle cx="80" cy="58" r="0.5" />
                    <rect x="90" y="30" width="2" height="0.5" />
                </g>
             )}

             {dirtyness > 60 && (
                // Level 2: Cobwebs in corners
                <g opacity="0.6" fill="#64748b">
                     <path d="M0 0 L15 0 L0 15 Z" opacity="0.5" />
                     <path d="M100 0 L85 0 L100 15 Z" opacity="0.5" />
                </g>
             )}

             {dirtyness > 90 && (
                // Level 3: Filth & Stains
                <g>
                     <circle cx="50" cy="50" r="4" fill="#0f172a" opacity="0.2" />
                     <path d="M20 40 Q 25 45 30 40" stroke="#000" strokeWidth="0.5" opacity="0.3" fill="none" />
                     <rect x="0" y="0" width="100" height="60" fill="#451a03" opacity="0.1" style={{mixBlendMode: 'multiply'}} />
                </g>
             )}
        </g>

        <defs>
            <linearGradient id="sunGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
            </linearGradient>
        </defs>

      </svg>

      {/* --- AVATAR --- */}
      <div className="absolute bottom-[20%] left-[40%] w-[20%] h-[35%] z-10">
          <PixelAvatar 
             phase={tempPhase || "idle"}
             equippedItems={equippedItems} 
             className="w-full h-full"
          />
      </div>

    </div>
  );
};

export default CellRoom;
