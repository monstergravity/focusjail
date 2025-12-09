import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, XCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { FocusHistory } from '../types';

interface FocusCalendarProps {
  history: FocusHistory;
}

const FocusCalendar: React.FC<FocusCalendarProps> = ({ history }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 is Sunday

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  const todayDate = today.getDate();

  const renderDays = () => {
    const days = [];
    
    // Empty cells for days before the 1st
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 bg-slate-900/50 border border-slate-800"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const minutes = history[dateKey] || 0;
      
      // Determine Status
      // Logic:
      // Green: >= 15 mins (Success)
      // Yellow: > 0 and < 15 mins (Partial)
      // Red: 0 mins (Failure) - Only for past days or today
      
      const isFuture = (year > today.getFullYear()) || 
                       (year === today.getFullYear() && month > today.getMonth()) ||
                       (year === today.getFullYear() && month === today.getMonth() && day > todayDate);

      let statusColor = 'bg-slate-900'; // Default/Future
      let borderColor = 'border-slate-800';
      let icon = null;

      if (!isFuture) {
        if (minutes >= 15) {
          statusColor = 'bg-green-900/40';
          borderColor = 'border-green-600';
          icon = <CheckCircle size={16} className="text-green-500" />;
        } else if (minutes > 0) {
          statusColor = 'bg-yellow-900/40';
          borderColor = 'border-yellow-600';
          icon = <AlertTriangle size={16} className="text-yellow-500" />;
        } else {
          statusColor = 'bg-red-900/40';
          borderColor = 'border-red-600';
          icon = <XCircle size={16} className="text-red-500" />;
        }
      }

      days.push(
        <div 
          key={day} 
          className={`h-24 p-2 border relative transition-all group ${statusColor} ${borderColor} hover:bg-slate-800`}
        >
          <div className="flex justify-between items-start">
             <span className={`font-mono font-bold ${day === todayDate && isCurrentMonth ? 'text-orange-500 bg-orange-900/30 px-1 rounded' : 'text-slate-400'}`}>
                {day}
             </span>
             {icon}
          </div>
          
          {!isFuture && (
             <div className="absolute bottom-2 right-2 text-right">
                <div className={`text-xl font-bold font-mono ${minutes >= 15 ? 'text-green-400' : minutes > 0 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {minutes}
                </div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wide">MINS</div>
             </div>
          )}

          {isFuture && (
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-20 pointer-events-none">
                <span className="text-4xl text-slate-600">?</span>
             </div>
          )}
        </div>
      );
    }

    return days;
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="bg-slate-800 border-4 border-slate-700 p-6 rounded-sm">
      <div className="flex items-center justify-between mb-6">
         <div className="flex items-center gap-3">
            <CalendarIcon className="text-orange-500" size={24} />
            <h2 className="text-2xl text-slate-100 font-bold uppercase tracking-widest">Time Served Log</h2>
         </div>
         
         <div className="flex items-center gap-4 bg-slate-900 px-4 py-2 border border-slate-600 rounded-sm">
            <button onClick={prevMonth} className="text-slate-400 hover:text-white"><ChevronLeft /></button>
            <span className="font-mono text-lg font-bold min-w-[120px] text-center text-orange-400">
                {monthNames[month]} {year}
            </span>
            <button onClick={nextMonth} className="text-slate-400 hover:text-white"><ChevronRight /></button>
         </div>
      </div>

      <div className="grid grid-cols-7 mb-2 text-center">
         {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
             <div key={d} className="text-slate-500 font-bold text-xs uppercase tracking-widest py-2">
                 {d}
             </div>
         ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
         {renderDays()}
      </div>

      <div className="mt-6 flex items-center gap-6 text-xs font-mono border-t border-slate-700 pt-4">
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-900/40 border border-green-600"></div>
            <span className="text-slate-400">GOOD BEHAVIOR (15+ MINS)</span>
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-900/40 border border-yellow-600"></div>
            <span className="text-slate-400">PARTIAL EFFORT (&lt;15 MINS)</span>
         </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-900/40 border border-red-600"></div>
            <span className="text-slate-400">INFRACTION (0 MINS)</span>
         </div>
      </div>
    </div>
  );
};

export default FocusCalendar;