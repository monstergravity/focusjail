
import React, { useState } from 'react';
import { Users, Copy, UserPlus, Radio, Check, Loader2, ShieldAlert, AlertCircle, Pickaxe } from 'lucide-react';
import { Cellmate, ContrabandItem } from '../types';
import TunnelView from './TunnelView';

interface CellmatesProps {
  userCode: string;
  cellmates: Cellmate[];
  currentUserMinutes: number;
  tunnelProgress: number; // Meters dug
  equippedItems: ContrabandItem[];
  lastDigDate: string;
  onAddCellmate: (code: string) => void;
}

const Cellmates: React.FC<CellmatesProps> = ({ userCode, cellmates, tunnelProgress, equippedItems, lastDigDate, onAddCellmate }) => {
  const [inviteInput, setInviteInput] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(userCode);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const code = inviteInput.trim();
    if (!code) return;

    setJoinError(null);

    if (code === userCode) {
        setJoinError("WARDEN ALERT: You cannot invite yourself. Isolation protocols in effect.");
        return;
    }

    if (cellmates.some(mate => mate.id === code)) {
        setJoinError("WARDEN ALERT: This inmate is already in your cell block.");
        return;
    }

    setIsJoining(true);
    setTimeout(() => {
      onAddCellmate(code);
      setInviteInput('');
      setIsJoining(false);
    }, 1500);
  };

  const today = new Date().toISOString().split('T')[0];
  const isRusty = lastDigDate !== today;

  return (
    <div className="bg-slate-800 border-4 border-slate-700 p-6 rounded-sm relative overflow-hidden">
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <Users className="text-orange-500" size={24} />
        <h2 className="text-2xl text-slate-100 font-bold uppercase tracking-widest">Syndicate Ops</h2>
      </div>

      {/* THE GREAT ESCAPE TUNNEL */}
      <div className="mb-8 relative z-10">
          <TunnelView 
            currentMeters={tunnelProgress}
            targetMeters={5000}
            cellmates={cellmates}
            equippedItems={equippedItems}
            isRusty={isRusty}
          />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        
        {/* Your Code Section */}
        <div className="space-y-6">
          <div className="bg-slate-900/50 p-4 border-l-4 border-orange-500">
            <label className="block text-slate-500 text-xs font-bold mb-2 uppercase tracking-wider">Your Inmate Call Sign</label>
            <div className="flex gap-2">
              <div className="flex-1 bg-black border border-slate-600 p-3 font-mono text-xl text-green-400 tracking-widest text-center shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]">
                {userCode}
              </div>
              <button 
                onClick={handleCopy}
                className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 border border-slate-600 active:translate-y-1 transition-all flex items-center justify-center"
              >
                {copyFeedback ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
              </button>
            </div>
            <p className="text-slate-500 text-xs mt-2">Share this code to recruit accomplices for synchronized focus sessions.</p>
          </div>

          <form onSubmit={handleJoin} className="bg-slate-900/50 p-4 border-l-4 border-slate-500">
            <label className="block text-slate-500 text-xs font-bold mb-2 uppercase tracking-wider">Connect to Cellmate</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={inviteInput}
                onChange={(e) => {
                    setInviteInput(e.target.value);
                    setJoinError(null);
                }}
                placeholder="ENTER CODE..."
                className={`flex-1 bg-slate-900 border p-3 text-slate-200 focus:outline-none font-mono placeholder-slate-700 transition-colors ${joinError ? 'border-red-500' : 'border-slate-600 focus:border-orange-500'}`}
              />
              <button 
                type="submit"
                disabled={isJoining || !inviteInput}
                className="bg-orange-700 hover:bg-orange-600 disabled:bg-slate-800 disabled:text-slate-600 text-white px-4 border border-orange-900 active:translate-y-1 transition-all flex items-center justify-center min-w-[60px]"
              >
                {isJoining ? <Loader2 className="animate-spin" size={20} /> : <UserPlus size={20} />}
              </button>
            </div>
            {joinError && (
                <div className="mt-2 text-red-400 text-xs flex items-center gap-1 font-bold animate-pulse">
                    <AlertCircle size={12} />
                    <span>{joinError}</span>
                </div>
            )}
          </form>
        </div>

        {/* List Section */}
        <div className="bg-black/20 border-2 border-slate-700 p-4 min-h-[300px]">
          <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-2">
            <h3 className="text-slate-400 font-bold uppercase text-sm">Active Connections</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-green-500 font-mono">LIVE_LINK</span>
            </div>
          </div>

          <ul className="space-y-2">
            {cellmates.length === 0 ? (
              <li className="text-center py-8 text-slate-600 flex flex-col items-center">
                <Radio size={32} className="mb-2 opacity-50" />
                <span className="text-sm font-mono uppercase">No signals detected...</span>
                <span className="text-xs">Invite friends to dig together.</span>
              </li>
            ) : (
              cellmates.map((mate) => (
                <li key={mate.id} className="bg-slate-800 border border-slate-600 p-3 flex items-center justify-between group hover:border-orange-500 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-700 flex items-center justify-center border border-slate-500">
                      <ShieldAlert size={16} className="text-slate-400" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-200 text-sm tracking-wide">{mate.name}</div>
                      <div className="text-xs text-slate-500 font-mono">ID: {mate.id.substring(0,12)}...</div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 text-xs font-bold uppercase rounded-sm border ${mate.status === 'focusing' ? 'bg-green-900/30 text-green-400 border-green-800' : 'bg-slate-900 text-slate-500 border-slate-700'}`}>
                    {mate.status}
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Cellmates;
