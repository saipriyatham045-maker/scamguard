
import React from 'react';
import { SmsAlert } from '../types';
import { ShieldCheck, UserMinus, Clock, MessageSquare } from 'lucide-react';

interface AlertsTabProps {
  alerts: SmsAlert[];
  onMarkSafe: (id: string) => void;
  onBlock: (num: string) => void;
}

const AlertsTab: React.FC<AlertsTabProps> = ({ alerts, onMarkSafe, onBlock }) => {
  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-white">Security Alerts</h2>
        <span className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded-full font-bold">
            {alerts.filter(a => !a.isMarkedSafe).length} NEW
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-600 gap-4">
           <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center">
             <ShieldCheck className="w-8 h-8" />
           </div>
           <p className="text-sm">No threats detected yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className={`p-4 rounded-2xl border-l-4 transition-all ${alert.isMarkedSafe ? 'bg-slate-800 border-slate-600 opacity-60' : 'bg-red-500/5 border-red-500'}`}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-white text-sm">{alert.sender}</h4>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500">
                    <Clock className="w-3 h-3" />
                    {new Date(alert.timestamp).toLocaleString()}
                  </div>
                </div>
                <div className={`px-2 py-1 rounded text-[10px] font-black uppercase ${alert.isMarkedSafe ? 'text-slate-500' : 'bg-red-500/10 text-red-500'}`}>
                   {alert.riskScore}% {alert.category}
                </div>
              </div>

              <div className="bg-black/10 rounded-xl p-3 mb-4 text-xs italic text-slate-300">
                 "{alert.message}"
              </div>

              {!alert.isMarkedSafe && (
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => onBlock(alert.sender)}
                    className="bg-red-600/10 text-red-500 py-2 rounded-xl text-xs font-bold hover:bg-red-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <UserMinus className="w-3 h-3" /> BLOCK
                  </button>
                  <button 
                    onClick={() => onMarkSafe(alert.id)}
                    className="bg-slate-700 text-slate-300 py-2 rounded-xl text-xs font-bold hover:bg-slate-600 transition-all flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-3 h-3" /> SAFE
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertsTab;
