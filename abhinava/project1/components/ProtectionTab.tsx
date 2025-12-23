
import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Battery, Activity, Zap, Smartphone, Loader2, CheckCircle } from 'lucide-react';

interface ProtectionTabProps {
  isOn: boolean;
  onToggle: () => void;
  onSimulate: () => void;
  onScanDevice: () => void;
}

const ProtectionTab: React.FC<ProtectionTabProps> = ({ isOn, onToggle, onSimulate, onScanDevice }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    // Simulate scanning local SMS database
    setTimeout(() => {
      onScanDevice();
      setIsScanning(false);
      setScanComplete(true);
      setTimeout(() => setScanComplete(false), 3000);
    }, 2500);
  };

  return (
    <div className="p-6 flex flex-col gap-6">
      {/* Main Status Hero */}
      <div className={`rounded-3xl p-8 flex flex-col items-center text-center transition-colors ${isOn ? 'bg-slate-800' : 'bg-slate-800/50'}`}>
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-all duration-500 ${isOn ? 'bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]' : 'bg-slate-700'}`}>
          {isOn ? <ShieldCheck className="w-12 h-12 text-white" /> : <ShieldAlert className="w-12 h-12 text-slate-500" />}
        </div>
        
        <h2 className={`text-2xl font-bold mb-2 ${isOn ? 'text-white' : 'text-slate-400'}`}>
          {isOn ? 'PROTECTION ACTIVE' : 'PROTECTION DISABLED'}
        </h2>
        <p className="text-slate-400 text-sm mb-8">
          {isOn ? 'Monitoring incoming SMS for phishing links in real-time.' : 'Your device is vulnerable to link-based scams.'}
        </p>

        <button 
          onClick={onToggle}
          className={`w-full max-w-[200px] py-4 rounded-full font-bold text-sm transition-all ${
            isOn 
            ? 'bg-slate-700 text-white hover:bg-slate-600' 
            : 'bg-red-600 text-white hover:bg-red-500'
          }`}
        >
          {isOn ? 'DISABLE SHIELD' : 'ENABLE SHIELD'}
        </button>
      </div>

      {/* Device Scan Feature */}
      <div className="bg-gradient-to-br from-indigo-900/40 to-slate-800 p-6 rounded-3xl border border-indigo-500/20">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center">
            <Smartphone className="w-6 h-6 text-indigo-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-bold">Local Message Scan</h3>
            <p className="text-xs text-slate-400">Scan existing SMS on this device</p>
          </div>
        </div>
        
        <button 
          onClick={handleScan}
          disabled={isScanning}
          className={`w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
            scanComplete 
            ? 'bg-green-600 text-white' 
            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20'
          }`}
        >
          {isScanning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              SCANNING INBOX...
            </>
          ) : scanComplete ? (
            <>
              <CheckCircle className="w-4 h-4" />
              SCAN COMPLETE
            </>
          ) : (
            'SCAN DEVICE MESSAGES'
          )}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800 p-4 rounded-2xl flex items-center gap-3 border border-slate-700/50">
          <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
            <Battery className="w-5 h-5 text-green-500" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-bold">Battery Impact</p>
            <p className="text-sm font-bold text-white">&lt; 0.8% /day</p>
          </div>
        </div>
        <div className="bg-slate-800 p-4 rounded-2xl flex items-center gap-3 border border-slate-700/50">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Activity className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-bold">Scan Latency</p>
            <p className="text-sm font-bold text-white">&lt; 1.5s</p>
          </div>
        </div>
      </div>

      {/* Permissions Check */}
      <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/30">
        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Security Layer Status</h3>
        <div className="space-y-3">
          <PermissionItem label="READ_SMS_PERMISSION" active={true} />
          <PermissionItem label="REALTIME_MONITOR" active={isOn} />
          <PermissionItem label="OVERLAY_ALERTS" active={true} />
        </div>
      </div>

      {/* Debug Simulation */}
      <div className="mt-4 pt-4 border-t border-slate-800">
         <p className="text-xs text-slate-500 mb-2 font-bold tracking-wider uppercase">Testing & Simulation</p>
         <button 
           onClick={onSimulate}
           className="w-full flex items-center justify-center gap-2 bg-slate-800/50 border border-slate-700 p-4 rounded-2xl text-slate-300 text-sm font-medium hover:bg-slate-700 transition-colors"
         >
           <Zap className="w-4 h-4 text-yellow-500" />
           Trigger Simulation SMS
         </button>
      </div>
    </div>
  );
};

const PermissionItem = ({ label, active }: { label: string, active: boolean }) => (
  <div className="flex items-center justify-between">
    <span className="text-[11px] text-slate-300 font-mono">{label}</span>
    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${active ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
      {active ? 'ACTIVE' : 'INACTIVE'}
    </span>
  </div>
);

export default ProtectionTab;
