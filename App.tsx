
import React, { useState, useEffect } from 'react';
import { LayoutGrid, CheckCircle, Shield, Menu, X, Key, Users, Calendar, ShoppingBag, Gem, Lock } from 'lucide-react';
import FocusTimer from './components/FocusTimer';
import TaskList from './components/TaskList';
import Cellmates from './components/Cellmates';
import FocusCalendar from './components/FocusCalendar';
import Leaderboard from './components/Leaderboard';
import PromotionModal from './components/PromotionModal';
import CellRadio from './components/CellRadio';
import Commissary from './components/Commissary';
import CellRoom from './components/CellRoom';
import WardenEncounter from './components/WardenEncounter';
import { InmateLevel, Task, GameState, ContrabandItem, RoomState } from './types';
import { selectApiKey } from './services/geminiService';

const App: React.FC = () => {
  // FULL CATALOG OF ITEMS (Updated per 5-Zone Spec with Diamonds)
  const CATALOG: ContrabandItem[] = [
    // --- ZONE A: REST (BED) ---
    { id: 'bed_0', name: "Moldy Mattress", rarity: 'COMMON', icon: "🛏️", description: "It smells like despair.", slot: 'BED', visualId: 'bed_mattress', price: 0, purchased: true, equipped: true },
    { id: 'bed_1', name: "Iron Bunk", rarity: 'COMMON', icon: "🛏️", description: "At least it's off the floor.", slot: 'BED', visualId: 'bed_bunk', price: 0, purchased: false, unlockCondition: "Focus 5 Hours", equipped: false },
    { id: 'bed_2', name: "Clean Duvet", rarity: 'RARE', icon: "🛌", description: "Soft and smells of soap.", slot: 'BED', visualId: 'bed_duvet', price: 50, purchased: false, equipped: false },
    { id: 'bed_3', name: "Memory Foam", rarity: 'LEGENDARY', icon: "☁️", description: "Spinal support.", slot: 'BED', visualId: 'bed_foam', price: 150, purchased: false, equipped: false },
    { id: 'bed_4', name: "King Canopy", rarity: 'LEGENDARY', icon: "👑", description: "Fit for a Model Citizen.", slot: 'BED', visualId: 'bed_king', price: 0, purchased: false, unlockCondition: "Reach Model Citizen", equipped: false },

    // --- ZONE B: WORK (TABLE) ---
    { id: 'tab_0', name: "No Table", rarity: 'COMMON', icon: "🚫", description: "Eat on the floor.", slot: 'TABLE', visualId: 'table_none', price: 0, purchased: true, equipped: true },
    { id: 'tab_1', name: "Rickety Table", rarity: 'COMMON', icon: "🪵", description: "Wobbly but functional.", slot: 'TABLE', visualId: 'table_rickety', price: 0, purchased: false, unlockCondition: "Focus 10 Hours", equipped: false },
    // Radio moved to DECOR
    { id: 'tab_3', name: "CRT TV + Console", rarity: 'LEGENDARY', icon: "📺", description: "Retro gaming station.", slot: 'TABLE', visualId: 'table_tv', price: 300, purchased: false, equipped: false },
    { id: 'tab_4', name: "Hacker Terminal", rarity: 'LEGENDARY', icon: "💻", description: "Control the mainframe.", slot: 'TABLE', visualId: 'table_hacker', price: 800, purchased: false, equipped: false },

    // --- ZONE C: AMBIENCE (WINDOW/WALL) ---
    // Windows
    { id: 'win_0', name: "Iron Bars", rarity: 'COMMON', icon: "⛓️", description: "No view, only hope.", slot: 'WINDOW', visualId: 'window_bars', price: 0, purchased: true, equipped: true },
    { id: 'win_1', name: "Small Window", rarity: 'RARE', icon: "🪟", description: "A glimpse of the sky.", slot: 'WINDOW', visualId: 'window_small', price: 0, purchased: false, unlockCondition: "3 Day Streak", equipped: false },
    { id: 'win_2', name: "God Rays", rarity: 'LEGENDARY', icon: "☀️", description: "Let there be light.", slot: 'WINDOW', visualId: 'window_rays', price: 0, purchased: false, unlockCondition: "7 Day Streak", equipped: false },
    // Walls
    { id: 'wall_0', name: "Bare Wall", rarity: 'COMMON', icon: "🧱", description: "Cold stone.", slot: 'WALL', visualId: 'wall_bare', price: 0, purchased: true, equipped: true },
    { id: 'wall_1', name: "Cyber Poster", rarity: 'RARE', icon: "🖼️", description: "Neon City dreams.", slot: 'WALL', visualId: 'wall_poster', price: 40, purchased: false, equipped: false },
    { id: 'wall_2', name: "Neon Sign", rarity: 'LEGENDARY', icon: "💡", description: "HUSTLE glows.", slot: 'WALL', visualId: 'wall_neon', price: 200, purchased: false, equipped: false },
    { id: 'wall_kobe', name: "Mamba Tribute", rarity: 'LEGENDARY', icon: "🏀", description: "Legends are forever.", slot: 'WALL', visualId: 'wall_kobe', price: 824, purchased: false, equipped: false },

    // --- ZONE D: COMFORT (FLOOR) ---
    { id: 'flr_0', name: "Concrete", rarity: 'COMMON', icon: "⬜", description: "Cold on the feet.", slot: 'FLOOR', visualId: 'floor_concrete', price: 0, purchased: true, equipped: true },
    { id: 'flr_1', name: "Swept Floor", rarity: 'COMMON', icon: "🧹", description: "A bit cleaner.", slot: 'FLOOR', visualId: 'floor_swept', price: 0, purchased: false, unlockCondition: "Session > 25m", equipped: false },
    { id: 'flr_2', name: "Woven Rug", rarity: 'RARE', icon: "🧶", description: "Ties the room together.", slot: 'FLOOR', visualId: 'floor_rug', price: 100, purchased: false, equipped: false },
    { id: 'flr_3', name: "Wood Planks", rarity: 'LEGENDARY', icon: "🪵", description: "Warm and creaky.", slot: 'FLOOR', visualId: 'floor_wood', price: 500, purchased: false, equipped: false },
    { id: 'flr_4', name: "Persian Carpet", rarity: 'LEGENDARY', icon: "🕌", description: "Luxury fit for a kingpin.", slot: 'FLOOR', visualId: 'floor_persian', price: 1000, purchased: false, equipped: false },

    // --- ZONE E: LIFE (DECOR/PET) ---
    { id: 'dec_radio', name: "Cell Radio", rarity: 'RARE', icon: "📻", description: "Tunes for the lonely.", slot: 'DECOR', visualId: 'decor_radio', price: 20, purchased: false, equipped: false },
    { id: 'dec_1', name: "Cactus", rarity: 'COMMON', icon: "🌵", description: "Prickly friend.", slot: 'DECOR', visualId: 'decor_cactus', price: 20, purchased: false, equipped: false },
    { id: 'dec_2', name: "Potted Plant", rarity: 'RARE', icon: "🌿", description: "Needs daily water.", slot: 'DECOR', visualId: 'decor_plant', price: 50, purchased: false, equipped: false },
    { id: 'dec_3', name: "Fish Tank", rarity: 'LEGENDARY', icon: "🐠", description: "They swim, you sit.", slot: 'DECOR', visualId: 'decor_tank', price: 200, purchased: false, equipped: false },
    
    // --- OUTFIT/HEAD/PET (Existing) ---
    { id: 'out_1', name: "Orange Jumpsuit", rarity: 'COMMON', icon: "🟧", description: "Standard issue.", slot: 'OUTFIT', visualId: 'outfit_orange', price: 0, purchased: true, equipped: true },
    { id: 'out_2', name: "Striped Uniform", rarity: 'LEGENDARY', icon: "👕", description: "Retro aesthetic.", slot: 'OUTFIT', visualId: 'outfit_stripes', price: 200, purchased: false, equipped: false },
    { id: 'hat_1', name: "Red Beanie", rarity: 'RARE', icon: "🧢", description: "Warm.", slot: 'HEAD', visualId: 'hat_beanie', price: 50, purchased: false, equipped: false },
    { id: 'pet_1', name: "Cell Rat", rarity: 'LEGENDARY', icon: "🐀", description: "He eats crumbs.", slot: 'PET', visualId: 'pet_rat', price: 0, purchased: true, equipped: true },
    { id: 'pet_2', name: "Pet Rock", rarity: 'COMMON', icon: "🪨", description: "Stoic.", slot: 'PET', visualId: 'pet_rock', price: 10, purchased: false, equipped: false },
  ];

  const [gameState, setGameState] = useState<GameState>({
    level: InmateLevel.NEW_INMATE,
    focusMinutesServed: 0,
    tasksCompleted: 0,
    streak: 1,
    cellmates: [],
    focusHistory: {},
    tunnel: {
        metersDug: 0,
        targetMeters: 5000,
        lastDigDate: new Date().toISOString().split('T')[0]
    },
    inventory: CATALOG,
    diamonds: 3000, // Initial Diamonds set to 3000 for testing
    hasWeekendPass: false,
    dirtyness: 0,
    lastLogin: Date.now(),
    lastWateredDate: '',
    lockdownUntil: null
  });

  const [showPromotion, setShowPromotion] = useState(false);
  const [wardenEventOpen, setWardenEventOpen] = useState(false);
  const [userCode] = useState(`INMATE-${Math.floor(1000 + Math.random() * 9000)}`);
  
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Clean your cell (Desk)', completed: false, category: 'CHORES' },
    { id: '2', text: 'Read rehabilitation manual', completed: false, category: 'WORK' }
  ]);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'timer' | 'tasks' | 'commissary' | 'cellmates' | 'calendar' | 'leaderboard'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- DIRTYNESS & LOGIN CHECK ---
  useEffect(() => {
      const now = Date.now();
      // Calculate full days passed since last login
      const msPerDay = 1000 * 60 * 60 * 24;
      const daysInactive = Math.floor((now - gameState.lastLogin) / msPerDay);
      
      let newDirtyness = gameState.dirtyness;
      
      // Increase dirtyness by 10% for every 24 hours inactive
      if (daysInactive > 0) {
          const grimeIncrease = daysInactive * 10;
          newDirtyness = Math.min(100, newDirtyness + grimeIncrease);
          console.log(`Inmate inactive for ${daysInactive} days. Grime increased by ${grimeIncrease}%`);
      }

      setGameState(prev => ({ ...prev, dirtyness: newDirtyness, lastLogin: now }));
  }, []);

  // --- UNLOCK CHECKER ---
  useEffect(() => {
      setGameState(prev => {
          let updated = false;
          const newInventory = prev.inventory.map(item => {
              if (item.purchased) return item;

              let unlocked = false;
              if (item.unlockCondition === "Focus 5 Hours" && prev.focusMinutesServed >= 300) unlocked = true;
              if (item.unlockCondition === "Focus 10 Hours" && prev.focusMinutesServed >= 600) unlocked = true;
              if (item.unlockCondition === "3 Day Streak" && prev.streak >= 3) unlocked = true;
              if (item.unlockCondition === "7 Day Streak" && prev.streak >= 7) unlocked = true;
              if (item.unlockCondition === "Reach Model Citizen" && prev.level === InmateLevel.MODEL_CITIZEN) unlocked = true;
              // "Swept Floor" is handled in handleTimerComplete directly via flag.

              if (unlocked) {
                  updated = true;
                  return { ...item, purchased: true };
              }
              return item;
          });

          if (updated) return { ...prev, inventory: newInventory };
          return prev;
      });
  }, [gameState.focusMinutesServed, gameState.streak, gameState.level]);

  // WARDEN EVENT TRIGGER (Randomly, but higher chance if idle)
  useEffect(() => {
      const interval = setInterval(() => {
          // 5% chance every minute to trigger Warden
          if (Math.random() < 0.05) {
              setWardenEventOpen(true);
          }
      }, 60000); // Check every minute

      return () => clearInterval(interval);
  }, []);

  // Level Progression
  useEffect(() => {
    if (gameState.focusMinutesServed > 120 && gameState.tasksCompleted > 10) {
        if (gameState.level !== InmateLevel.MODEL_CITIZEN) {
            setGameState(prev => ({ ...prev, level: InmateLevel.MODEL_CITIZEN }));
            setShowPromotion(true);
        }
    } else if (gameState.focusMinutesServed > 60 && gameState.tasksCompleted > 5) {
        if (gameState.level !== InmateLevel.REFORM_STUDENT && gameState.level !== InmateLevel.MODEL_CITIZEN) {
            setGameState(prev => ({ ...prev, level: InmateLevel.REFORM_STUDENT }));
            setShowPromotion(true);
        }
    }
  }, [gameState.focusMinutesServed, gameState.tasksCompleted, gameState.level]);

  // Derive Room State from Equipped Items
  const calculateRoomState = (): RoomState => {
      const equipped = gameState.inventory.filter(i => i.equipped);
      const getVisual = (slot: string, defaultId: string) => equipped.find(i => i.slot === slot)?.visualId || defaultId;
      // Get all visuals for multi-item slots
      const getVisuals = (slot: string) => equipped.filter(i => i.slot === slot).map(i => i.visualId || '');

      return {
          dirtyness: gameState.dirtyness,
          bedId: getVisual('BED', 'bed_mattress'),
          tableId: getVisual('TABLE', 'table_none'),
          windowId: getVisual('WINDOW', 'window_bars'),
          floorId: getVisual('FLOOR', 'floor_concrete'),
          wallVisuals: getVisuals('WALL'),
          decorVisuals: getVisuals('DECOR'),
      };
  };

  const roomState = calculateRoomState();
  const equippedItems = gameState.inventory.filter(i => i.equipped);

  const handleTimerComplete = (minutes: number) => {
    const today = new Date();
    const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const metersEarned = Math.floor(minutes);
    const gemsEarned = Math.floor(minutes); 
    const cleanAmount = minutes >= 15 ? 20 : 5;

    setGameState(prev => {
        // Check for Swept Floor unlock
        let newInventory = prev.inventory;
        if (minutes >= 25) {
            newInventory = prev.inventory.map(i => 
                i.id === 'flr_1' ? { ...i, purchased: true } : i
            );
        }

        return {
            ...prev,
            inventory: newInventory,
            focusMinutesServed: prev.focusMinutesServed + minutes,
            focusHistory: {
                ...prev.focusHistory,
                [dateKey]: (prev.focusHistory[dateKey] || 0) + minutes
            },
            tunnel: {
                ...prev.tunnel,
                metersDug: prev.tunnel.metersDug + metersEarned,
                lastDigDate: dateKey
            },
            diamonds: prev.diamonds + gemsEarned,
            dirtyness: Math.max(0, prev.dirtyness - cleanAmount)
        };
    });
  };

  const handleTaskComplete = () => {
    setGameState(prev => ({ ...prev, tasksCompleted: prev.tasksCompleted + 1 }));
  };

  const handleWaterPlant = () => {
      const today = new Date().toISOString().split('T')[0];
      setGameState(prev => ({
          ...prev,
          lastWateredDate: today,
          diamonds: prev.diamonds + 5
      }));
  };

  const handleAddCellmate = (code: string) => {
    const newMate = {
        id: code,
        name: `Inmate ${code.split('-')[1] || Math.floor(Math.random() * 1000)}`,
        status: Math.random() > 0.5 ? 'focusing' : 'idle' as 'focusing' | 'idle',
        joinedAt: Date.now()
    };
    setGameState(prev => ({ ...prev, cellmates: [...prev.cellmates, newMate] }));
    alert("WARDEN: New accomplice linked. Monitoring communication channels.");
  };

  const handleToggleEquip = (item: ContrabandItem) => {
      setGameState(prev => {
          const isEquipping = !item.equipped;
          const newInventory = prev.inventory.map(i => {
              // If MULTI-SLOT (WALL, DECOR): Don't unequip others
              if (item.slot === 'WALL' || item.slot === 'DECOR') {
                   if (i.id === item.id) return { ...i, equipped: isEquipping };
                   return i;
              }

              // If SINGLE-SLOT (BED, TABLE, etc): Unequip others in same slot
              if (isEquipping && item.slot && i.slot === item.slot && i.id !== item.id) {
                  return { ...i, equipped: false };
              }
              if (i.id === item.id) {
                  return { ...i, equipped: isEquipping };
              }
              return i;
          });
          return { ...prev, inventory: newInventory };
      });
  };

  const handleBuyItem = (item: ContrabandItem) => {
      if (gameState.diamonds >= item.price && !item.purchased) {
          setGameState(prev => ({
              ...prev,
              diamonds: prev.diamonds - item.price,
              inventory: prev.inventory.map(i => i.id === item.id ? { ...i, purchased: true } : i)
          }));
      }
  };

  const handleBribeWarden = () => {
      if (gameState.diamonds >= 50) {
          setGameState(prev => ({ 
              ...prev, 
              diamonds: prev.diamonds - 50,
              hasWeekendPass: true
          }));
      }
  };

  const handleWardenBonus = () => {
    setGameState(prev => ({
        ...prev,
        diamonds: prev.diamonds + 10 // Bonus for good behavior
    }));
  };

  const handleWardenPunishment = (): string => {
      // Logic: 
      // 40% Fine (Small loss)
      // 40% Vandalism (Dirtyness increase)
      // 20% Lockdown (Store ban for 7 days)
      const roll = Math.random();
      let msg = "";

      setGameState(prev => {
          if (roll < 0.4) {
              const fine = Math.min(prev.diamonds, 100);
              msg = `confiscated ${fine} diamonds from your stash.`;
              return { ...prev, diamonds: prev.diamonds - fine };
          } else if (roll < 0.8) {
              msg = "trashed your cell searching for contraband. (+30% Grime)";
              return { ...prev, dirtyness: Math.min(100, prev.dirtyness + 30) };
          } else {
              const oneWeek = 7 * 24 * 60 * 60 * 1000;
              msg = "ordered a complete LOCKDOWN. The Commissary is closed for 1 week.";
              return { ...prev, lockdownUntil: Date.now() + oneWeek };
          }
      });

      return msg;
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-['VT323'] flex flex-col md:flex-row overflow-hidden relative">
      
      {showPromotion && <PromotionModal level={gameState.level} onClose={() => setShowPromotion(false)} />}
      
      <WardenEncounter 
         isOpen={wardenEventOpen}
         onClose={() => setWardenEventOpen(false)}
         isFocusing={activeTab === 'timer'} 
         diamonds={gameState.diamonds}
         onBribe={handleBribeWarden}
         onBonus={handleWardenBonus}
         onPunish={handleWardenPunishment}
      />

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:relative z-40 md:w-80 h-full bg-slate-950 border-r border-slate-800 flex flex-col
        transition-transform duration-500 ease-in-out shadow-2xl
        ${mobileMenuOpen ? 'translate-x-0 w-72' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-8 border-b border-slate-800 flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-600 flex items-center justify-center rounded-sm shadow-[0_0_15px_rgba(234,88,12,0.4)]">
                <Shield className="text-slate-900" size={28} />
            </div>
            <div>
                <h1 className="text-3xl font-bold leading-none text-white tracking-widest">FOCUS<br/>JAIL</h1>
            </div>
            <button className="md:hidden ml-auto text-slate-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
                <X size={28} />
            </button>
        </div>

        <div className="p-8 border-b border-slate-800">
            <div className="flex justify-between items-center mb-2">
                <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Current Status</div>
                <div className="flex items-center gap-1 text-blue-400 font-mono text-xs">
                    <Gem size={12} />
                    <span>{gameState.diamonds}</span>
                </div>
            </div>
            <div className="text-2xl text-orange-400 font-bold mb-2 tracking-wide">{gameState.level}</div>
            <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-orange-600 h-full transition-all duration-1000" style={{ width: `${Math.min((gameState.focusMinutesServed / 120) * 100, 100)}%` }}></div>
            </div>
            <div className="text-xs text-right text-slate-500 mt-2 font-mono">{Math.floor(gameState.focusMinutesServed)} / 120 mins to freedom</div>
        </div>

        <nav className="flex-1 p-6 space-y-3 overflow-y-auto">
            {[
                { id: 'dashboard', label: 'My Cell', icon: LayoutGrid },
                { id: 'timer', label: 'Serve Time', icon: Shield }, 
                { id: 'tasks', label: 'Daily Labor', icon: CheckCircle },
                { id: 'commissary', label: 'Commissary', icon: ShoppingBag },
                { id: 'leaderboard', label: 'Most Wanted', icon: Users },
                { id: 'calendar', label: 'Parole Calendar', icon: Calendar },
                { id: 'cellmates', label: 'Syndicate Ops', icon: Users },
            ].map((item) => (
                <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id as any); setMobileMenuOpen(false); }}
                    className={`
                        w-full flex items-center gap-4 px-5 py-4 rounded-md transition-all duration-300 uppercase tracking-wider font-bold text-lg
                        ${activeTab === item.id 
                            ? 'translate-x-2 bg-gradient-to-r from-orange-900/40 to-slate-900 text-orange-500 border-l-4 border-orange-500 shadow-[0_4px_12px_rgba(0,0,0,0.3)] scale-105' 
                            : 'text-slate-500 hover:bg-slate-900 hover:text-slate-300 hover:translate-x-1'}
                    `}
                >
                    <item.icon size={22} className={activeTab === item.id ? 'animate-pulse' : ''} />
                    {item.label}
                </button>
            ))}
        </nav>
        
        <div className="p-2 border-t border-slate-800">
            <button onClick={() => setWardenEventOpen(true)} className="text-[10px] text-slate-700 w-full text-center hover:text-red-500 uppercase">
                TEST: Trigger Warden
            </button>
        </div>

        <div className="p-6 border-t border-slate-800 bg-slate-950/50">
             <button onClick={() => selectApiKey()} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-orange-500 transition-colors w-full justify-center group">
                <Key size={14} className="group-hover:text-orange-400 transition-colors" />
                <span>Configure API Key</span>
             </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto relative bg-slate-900">
        <header className="md:hidden p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between sticky top-0 z-40 shadow-md">
            <div className="flex items-center gap-2">
                 <div className="w-8 h-8 bg-orange-600 flex items-center justify-center rounded-sm">
                    <Shield className="text-slate-900" size={16} />
                </div>
                <span className="font-bold text-lg tracking-widest">FOCUS JAIL</span>
            </div>
            <button onClick={() => setMobileMenuOpen(true)} className="text-slate-200 hover:text-orange-500 transition-colors">
                <Menu size={28} />
            </button>
        </header>

        <div key={activeTab} className="p-6 md:p-12 max-w-7xl mx-auto space-y-8 animate-page">
            
            {activeTab === 'dashboard' && (
                <>
                    <header className="mb-8 border-b border-slate-800 pb-6 flex justify-between items-end">
                        <div>
                            <h2 className="text-4xl md:text-5xl text-white font-bold uppercase mb-2 tracking-wide">Inmate Cell Block</h2>
                            <p className="text-slate-400 text-xl">"Your sanctuary. Evolve it with your focus."</p>
                        </div>
                    </header>

                    <div className="flex flex-col gap-8">
                         {/* Cell Room - Full Width */}
                         <div className="w-full">
                            <CellRoom roomState={roomState} equippedItems={equippedItems} className="w-full aspect-video shadow-2xl" />
                            
                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="bg-slate-800 p-6 border-l-4 border-orange-500">
                                    <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Hygiene Level</div>
                                    <div className="text-3xl text-slate-200 font-bold">{100 - roomState.dirtyness}%</div>
                                    {roomState.dirtyness > 50 && <div className="text-xs text-red-500 mt-1 font-bold animate-pulse">STATUS: FILTHY (Need Focus)</div>}
                                </div>
                                <div className="bg-slate-800 p-6 border-l-4 border-blue-500">
                                    <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Privileges</div>
                                    <div className="text-sm text-slate-300 font-mono">
                                        BED: {gameState.inventory.find(i=>i.visualId === roomState.bedId)?.name || 'None'}<br/>
                                        FLOOR: {gameState.inventory.find(i=>i.visualId === roomState.floorId)?.name || 'None'}
                                    </div>
                                </div>
                            </div>
                         </div>
                    </div>
                </>
            )}

            {activeTab === 'timer' && (
                <div className="flex flex-col items-center justify-center min-h-[80vh]">
                    <div className="w-full max-w-5xl">
                        <FocusTimer level={gameState.level} onComplete={handleTimerComplete} cellmateCount={gameState.cellmates.length} equippedItems={equippedItems} />
                    </div>
                </div>
            )}

            {activeTab === 'commissary' && (
                <div className="max-w-6xl mx-auto pt-4">
                    {gameState.lockdownUntil && gameState.lockdownUntil > Date.now() ? (
                        <div className="bg-red-900/20 border-4 border-red-600 p-12 text-center rounded animate-pulse">
                            <Lock size={64} className="text-red-500 mx-auto mb-6" />
                            <h2 className="text-5xl font-bold text-red-500 uppercase tracking-widest mb-4">LOCKDOWN ACTIVE</h2>
                            <p className="text-xl text-red-300 font-mono mb-8">The Warden has restricted commissary access.</p>
                            <div className="inline-block bg-black px-6 py-3 rounded border border-red-800">
                                <span className="text-red-500 font-mono">Access restored in: {Math.ceil((gameState.lockdownUntil - Date.now()) / (1000 * 60 * 60 * 24))} Days</span>
                            </div>
                        </div>
                    ) : (
                        <Commissary 
                            inventory={gameState.inventory} 
                            diamonds={gameState.diamonds} 
                            onBuy={handleBuyItem} 
                            onEquip={handleToggleEquip} 
                        />
                    )}
                </div>
            )}

            {activeTab === 'calendar' && (
                <div className="max-w-5xl mx-auto pt-4">
                    <FocusCalendar history={gameState.focusHistory} />
                </div>
            )}

            {activeTab === 'tasks' && (
                 <div className="max-w-4xl mx-auto pt-4">
                    <TaskList 
                        tasks={tasks} 
                        setTasks={setTasks} 
                        onTaskComplete={handleTaskComplete} 
                        equippedItems={equippedItems}
                        lastWateredDate={gameState.lastWateredDate}
                        onWaterPlant={handleWaterPlant}
                    />
                 </div>
            )}

            {activeTab === 'leaderboard' && (
                 <div className="max-w-4xl mx-auto pt-4">
                    <Leaderboard currentUserId={userCode} currentUserMinutes={gameState.focusMinutesServed} currentUserLevel={gameState.level} />
                 </div>
            )}

            {activeTab === 'cellmates' && (
                <div className="max-w-5xl mx-auto pt-4">
                    <Cellmates userCode={userCode} cellmates={gameState.cellmates} currentUserMinutes={gameState.focusMinutesServed} tunnelProgress={gameState.tunnel.metersDug} equippedItems={equippedItems} lastDigDate={gameState.tunnel.lastDigDate} onAddCellmate={handleAddCellmate} />
                </div>
            )}

        </div>
      </main>
      
      {/* FLOATING WALKMAN WIDGET */}
      <CellRadio />
    </div>
  );
};

export default App;
