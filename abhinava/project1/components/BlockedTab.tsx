
import React, { useState } from 'react';
import { BlockedNumber } from '../types';
import { UserMinus, UserPlus, Phone, Search } from 'lucide-react';

interface BlockedTabProps {
  list: BlockedNumber[];
  onUnblock: (num: string) => void;
  onAdd: (num: string) => void;
}

const BlockedTab: React.FC<BlockedTabProps> = ({ list, onUnblock, onAdd }) => {
  const [newNum, setNewNum] = useState('');

  const handleAdd = () => {
    if (newNum.trim()) {
      onAdd(newNum.trim());
      setNewNum('');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-white">Blocked List</h2>
        <p className="text-sm text-slate-400">Manage senders who are automatically silenced.</p>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input 
            type="text" 
            value={newNum}
            onChange={(e) => setNewNum(e.target.value)}
            placeholder="Enter phone number..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-red-500"
          />
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
        </div>
        <button 
          onClick={handleAdd}
          className="bg-slate-700 p-3 rounded-xl text-white hover:bg-slate-600"
        >
          <UserPlus className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-2">
        {list.length === 0 ? (
          <div className="text-center py-20 text-slate-600">
            <UserMinus className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-sm">No blocked numbers</p>
          </div>
        ) : (
          list.map((item) => (
            <div key={item.number} className="bg-slate-800/50 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-white font-bold">{item.number}</p>
                <p className="text-[10px] text-slate-500 uppercase">Blocked on {new Date(item.timestamp).toLocaleDateString()}</p>
              </div>
              <button 
                onClick={() => onUnblock(item.number)}
                className="text-xs text-red-500 font-bold hover:bg-red-500/10 px-3 py-2 rounded-xl transition-all"
              >
                UNBLOCK
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BlockedTab;
