import React, { useMemo } from 'react';
import { Trophy, Medal, User, Crown } from 'lucide-react';
import { InmateLevel, LeaderboardEntry } from '../types';

interface LeaderboardProps {
  currentUserId: string;
  currentUserMinutes: number;
  currentUserLevel: InmateLevel;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ currentUserId, currentUserMinutes, currentUserLevel }) => {
  
  // Generate mock data and include current user
  const leaderboardData = useMemo(() => {
    const mockUsers: LeaderboardEntry[] = [
      { id: '101', name: 'Inmate-9921', focusMinutes: 3240, level: InmateLevel.MODEL_CITIZEN },
      { id: '102', name: 'Inmate-3320', focusMinutes: 2890, level: InmateLevel.MODEL_CITIZEN },
      { id: '103', name: 'Inmate-X772', focusMinutes: 2100, level: InmateLevel.MODEL_CITIZEN },
      { id: '104', name: 'Inmate-4004', focusMinutes: 1850, level: InmateLevel.REFORM_STUDENT },
      { id: '105', name: 'Inmate-J881', focusMinutes: 1620, level: InmateLevel.REFORM_STUDENT },
      { id: '106', name: 'Inmate-1102', focusMinutes: 1400, level: InmateLevel.REFORM_STUDENT },
      { id: '107', name: 'Inmate-B552', focusMinutes: 980, level: InmateLevel.REFORM_STUDENT },
      { id: '108', name: 'Inmate-0092', focusMinutes: 850, level: InmateLevel.NEW_INMATE },
      { id: '109', name: 'Inmate-K221', focusMinutes: 620, level: InmateLevel.NEW_INMATE },
      { id: '110', name: 'Inmate-L990', focusMinutes: 400, level: InmateLevel.NEW_INMATE },
      { id: '111', name: 'Inmate-M112', focusMinutes: 350, level: InmateLevel.NEW_INMATE },
      { id: '112', name: 'Inmate-N334', focusMinutes: 120, level: InmateLevel.NEW_INMATE },
    ];

    const currentUser: LeaderboardEntry = {
      id: currentUserId,
      name: currentUserId, // Using ID as name for current user in this context
      focusMinutes: Math.floor(currentUserMinutes),
      level: currentUserLevel
    };

    // Combine and sort
    const allUsers = [...mockUsers, currentUser].sort((a, b) => b.focusMinutes - a.focusMinutes);
    
    return allUsers;
  }, [currentUserId, currentUserMinutes, currentUserLevel]);

  const top10 = leaderboardData.slice(0, 10);
  const userRank = leaderboardData.findIndex(u => u.id === currentUserId) + 1;

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="text-yellow-400" size={20} />;
    if (rank === 2) return <Medal className="text-slate-300" size={20} />;
    if (rank === 3) return <Medal className="text-orange-600" size={20} />;
    return <span className="font-mono font-bold text-slate-500">#{rank}</span>;
  };

  return (
    <div className="bg-slate-800 border-4 border-slate-700 p-6 rounded-sm">
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="text-orange-500" size={24} />
        <div>
            <h2 className="text-2xl text-slate-100 font-bold uppercase tracking-widest leading-none">Most Wanted</h2>
            <p className="text-xs text-slate-500 uppercase tracking-wide">Top Focus Performance</p>
        </div>
      </div>

      <div className="bg-slate-900 border-2 border-slate-600 overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-700 text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-950">
            <div className="col-span-2 text-center">Rank</div>
            <div className="col-span-6">Inmate ID</div>
            <div className="col-span-4 text-right">Time Served</div>
        </div>

        {/* List */}
        <div className="divide-y divide-slate-800">
            {top10.map((entry, index) => {
                const rank = index + 1;
                const isCurrentUser = entry.id === currentUserId;
                
                return (
                    <div 
                        key={entry.id} 
                        className={`
                            grid grid-cols-12 gap-4 p-4 items-center transition-colors
                            ${isCurrentUser ? 'bg-orange-900/20' : 'hover:bg-slate-800'}
                        `}
                    >
                        <div className="col-span-2 flex justify-center">
                            {getRankIcon(rank)}
                        </div>
                        <div className="col-span-6 flex items-center gap-3">
                            <div className={`w-8 h-8 flex items-center justify-center rounded-sm border ${isCurrentUser ? 'border-orange-500 bg-orange-900/50' : 'border-slate-600 bg-slate-800'}`}>
                                <User size={16} className={isCurrentUser ? 'text-orange-400' : 'text-slate-400'} />
                            </div>
                            <div>
                                <div className={`font-mono font-bold ${isCurrentUser ? 'text-orange-400' : 'text-slate-200'}`}>
                                    {entry.name} {isCurrentUser && '(YOU)'}
                                </div>
                                <div className="text-[10px] text-slate-500 uppercase">{entry.level}</div>
                            </div>
                        </div>
                        <div className="col-span-4 text-right">
                            <span className="font-mono text-lg text-slate-200">{entry.focusMinutes}</span>
                            <span className="text-xs text-slate-600 ml-1">MINS</span>
                        </div>
                    </div>
                );
            })}
        </div>
      </div>

      {/* User Status Footer if not in top 10 */}
      {userRank > 10 && (
          <div className="mt-4 p-4 bg-slate-900 border-2 border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-4">
                  <span className="font-mono font-bold text-slate-500">#{userRank}</span>
                  <div className="font-mono font-bold text-orange-400">{currentUserId} (YOU)</div>
              </div>
              <div className="text-right">
                  <span className="font-mono text-lg text-slate-200">{Math.floor(currentUserMinutes)}</span>
                  <span className="text-xs text-slate-600 ml-1">MINS</span>
              </div>
          </div>
      )}
    </div>
  );
};

export default Leaderboard;