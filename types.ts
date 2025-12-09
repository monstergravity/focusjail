
export enum InmateLevel {
  NEW_INMATE = 'New Inmate',
  REFORM_STUDENT = 'Reform Student',
  MODEL_CITIZEN = 'Model Citizen'
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  category?: 'WORK' | 'CHORES' | 'SELF_CARE';
}

export interface Cellmate {
  id: string;
  name: string;
  status: 'focusing' | 'idle';
  joinedAt: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  focusMinutes: number;
  level: InmateLevel;
}

// Map 'YYYY-MM-DD' to minutes focused
export type FocusHistory = Record<string, number>;

export type ContrabandRarity = 'COMMON' | 'RARE' | 'LEGENDARY' | 'EPIC';

export type ItemSlot = 'HEAD' | 'FACE' | 'OUTFIT' | 'PET' | 'ACCESSORY' | 'BED' | 'TABLE' | 'WINDOW' | 'FLOOR' | 'DECOR' | 'WALL';

export interface ContrabandItem {
  id: string;
  name: string;
  description: string;
  rarity: ContrabandRarity;
  icon: string; // Emoji or Lucide icon name
  dateFound?: string;
  slot?: ItemSlot;
  visualId?: string; // e.g., 'hat_beanie'
  equipped?: boolean;
  
  // Economy & Progression
  price: number; // 0 means free/unlockable
  purchased: boolean;
  unlockCondition?: string; // Text description of unlock requirement
}

export interface RoomState {
  dirtyness: number; // 0-100%
  // Visual IDs for current room state
  bedId: string;
  tableId: string;
  windowId: string;
  floorId: string;
  wallVisuals: string[];
  decorVisuals: string[];
}

export interface TunnelProgress {
  metersDug: number;
  targetMeters: number;
  lastDigDate: string; // YYYY-MM-DD
}

export interface GameState {
  level: InmateLevel;
  focusMinutesServed: number;
  tasksCompleted: number;
  streak: number;
  cellmates: Cellmate[];
  focusHistory: FocusHistory;
  inventory: ContrabandItem[];
  tunnel: TunnelProgress;
  diamonds: number; // Renamed from cigarettes
  hasWeekendPass: boolean;
  dirtyness: number; // 0 (Clean) to 100 (Filthy)
  lastLogin: number; // Timestamp
  lastWateredDate?: string; // YYYY-MM-DD
  lockdownUntil: number | null; // Timestamp for when commissary access is restored
}
