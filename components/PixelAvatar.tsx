
import React from 'react';
import { ContrabandItem } from '../types';

export type TimerPhase = 'idle' | 'early' | 'mid' | 'late' | 'paused' | 'victory' | 'digging';

interface PixelAvatarProps {
  phase: TimerPhase;
  equippedItems?: ContrabandItem[];
  variant?: 'INMATE' | 'WARDEN';
  className?: string;
}

const PixelAvatar: React.FC<PixelAvatarProps> = ({ phase, equippedItems = [], variant = 'INMATE', className }) => {
  // Find equipped items for each slot (only relevant for inmate)
  const hat = equippedItems.find(i => i.slot === 'HEAD');
  const outfit = equippedItems.find(i => i.slot === 'OUTFIT');
  const face = equippedItems.find(i => i.slot === 'FACE');
  const pet = equippedItems.find(i => i.slot === 'PET');

  // Base colors
  const skin = phase === 'late' ? "#f87171" : "#fbbf24"; // Reddish if panic, else Amber
  const bg = "#1e293b"; // slate-800
  const shirtColor = outfit?.visualId === 'outfit_stripes' ? "#cbd5e1" : (outfit?.visualId === 'outfit_orange' ? "#ea580c" : "#f59e0b"); // Default to skin/yellow if no outfit or basic

  // WARDEN COLORS
  const wardenUniform = "#1e3a8a"; // Dark Blue
  const wardenCap = "#172554"; // Darker Blue
  const wardenBadge = "#facc15"; // Yellow/Gold

  // Animation Classes
  let bodyGroupClass = "";
  if (variant === 'WARDEN') {
      bodyGroupClass = "animate-pixel-idle"; // Warden just breathes
  } else {
    switch(phase) {
        case 'idle': bodyGroupClass = "animate-pixel-idle"; break;
        case 'early': bodyGroupClass = "animate-pixel-work"; break;
        case 'mid': bodyGroupClass = "animate-pixel-stress"; break;
        case 'late': bodyGroupClass = "animate-pixel-panic"; break;
        case 'victory': bodyGroupClass = "animate-pixel-jump"; break;
        case 'digging': bodyGroupClass = "animate-pixel-work"; break; // Bob while digging
        case 'paused': bodyGroupClass = "opacity-80"; break;
    }
  }

  // Helper for rendering outfit patterns
  const renderOutfit = () => {
    if (variant === 'WARDEN') {
        return (
            <g>
                <rect x="9" y="4" width="2" height="2" fill="#fff" /> {/* Collar */}
                <rect x="9" y="6" width="2" height="8" fill="#172554" opacity="0.5" /> {/* Tie/Button placket */}
                <rect x="4" y="6" width="3" height="3" fill={wardenBadge} /> {/* Badge */}
            </g>
        );
    }

    if (outfit?.visualId === 'outfit_stripes') {
        return (
            <g>
                <rect x="3" y="8" width="10" height="1" fill="#94a3b8" />
                <rect x="3" y="10" width="10" height="1" fill="#94a3b8" />
                <rect x="3" y="12" width="10" height="1" fill="#94a3b8" />
            </g>
        );
    }
    if (outfit?.visualId === 'outfit_orange') {
        return <rect x="9" y="9" width="3" height="2" fill="#c2410c" opacity="0.5" />;
    }
    return null;
  };

  const renderHat = () => {
      if (variant === 'WARDEN') {
          return (
              <g>
                  <rect x="2" y="0" width="12" height="3" fill={wardenCap} />
                  <rect x="2" y="3" width="12" height="1" fill="#000" opacity="0.5" /> {/* Visor shadow */}
                  <rect x="6" y="1" width="4" height="2" fill={wardenBadge} /> {/* Badge on hat */}
              </g>
          );
      }

      if (hat?.visualId === 'hat_beanie') {
          return <rect x="3" y="1" width="10" height="3" fill="#ef4444" rx="1" />;
      }
      if (hat?.visualId === 'hat_cap') {
          return (
              <g>
                  <rect x="3" y="1" width="10" height="2" fill="#2563eb" />
                  <rect x="3" y="3" width="12" height="1" fill="#2563eb" />
              </g>
          );
      }
      if (hat?.visualId === 'hat_crown') {
          return (
              <g>
                  <path d="M3 1v3h10V1l-2 2-3-2-3 2z" fill="#facc15" />
              </g>
          );
      }
      if (hat?.visualId === 'hat_cowboy') {
        return (
            <g>
                <rect x="1" y="3" width="14" height="1" fill="#78350f" />
                <rect x="3" y="0" width="10" height="3" fill="#78350f" />
            </g>
        );
      }
      return null;
  };

  const renderFace = () => {
      if (variant === 'WARDEN') {
          // Stern face, no accessories
          return null; 
      }

      if (face?.visualId === 'face_shades') {
          return (
            <g>
                <rect x="3" y="6" width="10" height="2" fill="#000" />
                <rect x="4" y="6" width="1" height="1" fill="#444" />
                <rect x="9" y="6" width="1" height="1" fill="#444" />
            </g>
          );
      }
      if (face?.visualId === 'face_mask') {
          return <rect x="4" y="9" width="8" height="4" fill="#60a5fa" rx="1" />;
      }
      if (face?.visualId === 'face_patch') {
        return (
            <g>
                 <rect x="4" y="6" width="3" height="2" fill="#000" />
                 <path d="M3 5l10 4" stroke="#000" strokeWidth="0.5" />
            </g>
        );
      }
      if (face?.visualId === 'face_monocle') {
        return (
            <g>
                 <rect x="9" y="6" width="3" height="3" stroke="#facc15" strokeWidth="0.5" fill="none" />
                 <rect x="11" y="9" width="1" height="2" fill="#facc15" />
            </g>
        );
      }
      return null;
  };

  const renderTool = () => {
      if (variant === 'WARDEN') {
          // Baton
          return (
              <rect x="12" y="8" width="1" height="6" fill="#000" transform="rotate(-15 12 11)" />
          );
      }

      if (phase === 'digging') {
          // If outfit is striped or orange, use Shovel (Pro), else Spoon (Newbie)
          const isPro = outfit?.visualId === 'outfit_stripes' || outfit?.visualId === 'outfit_orange';
          
          return (
             <g className="animate-pixel-dig" style={{ transformBox: 'fill-box', transformOrigin: '12px 12px' }}>
                {isPro ? (
                    // SHOVEL
                    <g transform="translate(10, 8)">
                        <rect x="0" y="0" width="1" height="6" fill="#78350f" transform="rotate(-45 0 6)" />
                        <path d="M-2 -2 L2 -2 L1 2 L-1 2 Z" fill="#94a3b8" transform="translate(0 0) rotate(-45)" />
                    </g>
                ) : (
                    // SPOON
                    <g transform="translate(10, 8)">
                        <rect x="0" y="0" width="1" height="5" fill="#cbd5e1" transform="rotate(-45 0 5)" />
                        <circle cx="0" cy="0" r="1.5" fill="#cbd5e1" transform="translate(0 0)" />
                    </g>
                )}
             </g>
          );
      }
      return null;
  };

  const renderPet = () => {
      if (variant === 'WARDEN') return null; // Warden has no pets... yet.

      if (pet?.visualId === 'pet_rat') {
          // Yellow Pixel Rat
          const isPanic = phase === 'late';
          const isPaused = phase === 'paused';
          const animClass = isPanic ? 'animate-pixel-panic' : (isPaused ? '' : 'animate-pixel-scurry');

          return (
              <g className={animClass}>
                  {/* Tail: Grey (x=16) */}
                  <rect x="16" y="13" width="2" height="1" fill="#94a3b8" />
                  <rect x="15" y="12" width="1" height="1" fill="#94a3b8" />
                  {/* Body: Yellow (x=18) */}
                  <rect x="18" y="12" width="5" height="3" fill="#fbbf24" />
                  {/* Head: Yellow (raised, x=21) */}
                  <rect x="21" y="10" width="3" height="3" fill="#fbbf24" />
                  {/* Ear (x=21) */}
                  <rect x="21" y="9" width="1" height="1" fill="#fbbf24" />
                  {/* Eye: Black (x=22) */}
                  <rect x="22" y="11" width="1" height="1" fill="#1e293b" />
                  {/* Snout (x=23) */}
                  <rect x="23" y="11" width="1" height="1" fill="#fbbf24" />
              </g>
          );
      }
      if (pet?.visualId === 'pet_rock') {
           const isPanic = phase === 'late';
           const animClass = isPanic ? "animate-pixel-stress" : "animate-pixel-roll";
           return (
             <g className={animClass} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <rect x="18" y="13" width="3" height="2" fill="#475569" rx="0.5" />
                <rect x="19" y="13" width="1" height="1" fill="#94a3b8" />
             </g>
           );
      }
      return null;
  };

  return (
    <div className={`relative image-pixelated transition-all duration-300 ${className || ''}`}>
      <svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl overflow-visible">
        
        {/* Animated Group (Body + Accessories) */}
        <g className={bodyGroupClass}>
            <g transform="translate(3, 0)">
                {/* --- BODY LAYER --- */}
                <rect x="3" y="2" width="10" height="12" fill={variant === 'WARDEN' ? wardenUniform : (outfit ? shirtColor : skin)} rx="1" />
                
                {/* If inmate outfit, maybe paint head skin. If Warden, head is skin color. */}
                {(outfit || variant === 'WARDEN') && <rect x="3" y="2" width="10" height="5" fill={skin} rx="0.5" />}

                {/* Outfit Details */}
                {renderOutfit()}

                {/* --- FACE LAYER --- */}
                {/* Eyes */}
                {face?.visualId !== 'face_shades' && (
                    <g fill={bg}>
                        {variant === 'WARDEN' ? (
                             // Warden Stern Eyes
                             <>
                                <rect x="4" y="6" width="2" height="1" />
                                <rect x="10" y="6" width="2" height="1" />
                             </>
                        ) : (
                             // Inmate Eyes Logic (simplified for brevity from previous file)
                             <>
                                {(phase === 'idle') ? (
                                    <>
                                        <rect x="4" y="6" width="2" height="2" />
                                        <rect x="10" y="6" width="2" height="2" />
                                        <rect x="5" y="6" width="1" height="1" fill="#fff" className="animate-eye-roll"/>
                                        <rect x="11" y="6" width="1" height="1" fill="#fff" className="animate-eye-roll"/>
                                    </>
                                ) : (
                                    <>
                                        <rect x="4" y="6" width="3" height="1" />
                                        <rect x="9" y="6" width="3" height="1" />
                                        <rect x="5" y="7" width="1" height="1" />
                                        <rect x="10" y="7" width="1" height="1" />
                                    </>
                                )}
                             </>
                        )}
                    </g>
                )}

                {renderFace()}

                {/* Mouth */}
                {variant === 'WARDEN' ? (
                    <rect x="6" y="10" width="4" height="1" fill={bg} />
                ) : (
                    <>
                        {(phase === 'early' || phase === 'mid' || phase === 'digging') && <rect x="6" y="11" width="4" height="1" fill={bg} />}
                        {phase === 'idle' && <rect x="6" y="10" width="4" height="1" fill={bg} />}
                        {phase === 'paused' && <rect x="7" y="10" width="2" height="2" rx="1" fill={bg} />}
                        {phase === 'late' && <rect x="6" y="10" width="4" height="2" rx="1" fill={bg} />}
                        {phase === 'victory' && <path d="M5 10h6v1H5z M6 11h4v1H6z" fill={bg} />}
                    </>
                )}

                {/* --- HAT LAYER --- */}
                {renderHat()}

                {/* --- TOOL LAYER --- */}
                {renderTool()}

                {/* Sweat Drops (Inmate Only) */}
                {variant === 'INMATE' && (phase === 'mid' || phase === 'digging') && (
                    <rect x="13" y="4" width="1" height="2" fill="#3b82f6" className="animate-sweat" />
                )}
            </g>
        </g>
        
        {/* --- INDEPENDENT PET LAYER --- */}
        {renderPet()}
      </svg>
    </div>
  );
};

export default PixelAvatar;
