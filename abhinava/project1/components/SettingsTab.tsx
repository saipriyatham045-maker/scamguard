
import React, { useState } from 'react';
import { Bell, Volume2, ShieldCheck, Info, ChevronRight, Moon, Share2, Star, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface SettingsTabProps {
  user: User;
}

const SettingsTab: React.FC<SettingsTabProps> = ({ user }) => {
  const [riskThreshold, setRiskThreshold] = useState(85);
  const [vibrate, setVibrate] = useState(true);
  const [sound, setSound] = useState(true);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-black text-white mb-2">Protection Menu</h2>

      {/* Profile Card (Read Only) */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-[2rem] border border-slate-700/50 shadow-xl flex items-center gap-5">
        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg shadow-red-900/20">
          <UserIcon className="w-8 h-8 text-white" />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-white font-bold text-lg truncate">{user.name}</h3>
          <p className="text-slate-400 text-xs truncate">Device Security Active</p>
        </div>
      </div>

      {/* Threshold Slider */}
      <div className="bg-slate-800/50 p-6 rounded-[2rem] space-y-4 border border-slate-700/30">
        <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-300">Detection Sensitivity</h3>
            <span className="text-red-500 font-black px-2 py-1 bg-red-500/10 rounded-lg">{riskThreshold}%</span>
        </div>
        <input 
          type="range" 
          min="50" 
          max="95" 
          value={riskThreshold}
          onChange={(e) => setRiskThreshold(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500"
        />
        <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-widest font-bold">
            Adjust threshold for alert triggers.
        </p>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <SettingToggle 
          icon={<Volume2 className="w-5 h-5 text-blue-500" />} 
          label="Custom Alert Sound" 
          checked={sound} 
          onChange={setSound} 
        />
        <SettingToggle 
          icon={<Bell className="w-5 h-5 text-purple-500" />} 
          label="Vibration Feedback" 
          checked={vibrate} 
          onChange={setVibrate} 
        />
        <SettingToggle 
          icon={<Moon className="w-5 h-5 text-yellow-500" />} 
          label="Silent Block" 
          checked={true} 
          disabled={true}
        />
      </div>

      {/* Info Sections */}
      <div className="space-y-2">
        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-4 mt-6">Application</h4>
        <SettingLink icon={<Info className="w-5 h-5 text-slate-400" />} label="How Protection Works" />
        <SettingLink icon={<ShieldCheck className="w-5 h-5 text-slate-400" />} label="Security Privacy Audit" />
        <SettingLink icon={<Share2 className="w-5 h-5 text-slate-400" />} label="Invite for Referral" />
        <SettingLink icon={<Star className="w-5 h-5 text-slate-400" />} label="Rate Experience" />
      </div>

      <div className="pt-8 pb-4 text-center">
        <p className="text-[10px] text-slate-600 uppercase tracking-[0.3em] font-black">ScamShield Enterprise v1.2.0</p>
        <p className="text-[9px] text-slate-700 mt-2 font-bold italic">Secure Node ID: SSA-04829-XJ</p>
      </div>
    </div>
  );
};

const SettingToggle = ({ icon, label, checked, onChange, disabled = false }: { icon: React.ReactNode, label: string, checked: boolean, onChange?: (v: boolean) => void, disabled?: boolean }) => (
  <div className={`bg-slate-800/30 p-4 rounded-2xl flex items-center justify-between border border-slate-700/20 ${disabled ? 'opacity-50' : ''}`}>
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-sm font-bold text-slate-200">{label}</span>
    </div>
    <button 
      onClick={() => onChange && onChange(!checked)}
      className={`w-10 h-6 rounded-full relative transition-colors ${checked ? 'bg-red-600' : 'bg-slate-700'}`}
    >
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${checked ? 'left-5' : 'left-1'}`} />
    </button>
  </div>
);

const SettingLink = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <button className="w-full bg-slate-800/20 hover:bg-slate-800/40 p-4 rounded-2xl flex items-center justify-between transition-all border border-transparent hover:border-slate-700/50">
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-sm font-medium text-slate-300">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-slate-600" />
  </button>
);

export default SettingsTab;
