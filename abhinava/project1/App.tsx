
import React, { useState, useCallback } from 'react';
import { ActiveTab, SmsAlert, BlockedNumber, ScamResult, User } from './types';
import ProtectionTab from './components/ProtectionTab';
import UrlCheckerTab from './components/UrlCheckerTab';
import AlertsTab from './components/AlertsTab';
import BlockedTab from './components/BlockedTab';
import SettingsTab from './components/SettingsTab';
import { Shield, Search, AlertTriangle, UserX, Settings, X, ShieldAlert } from 'lucide-react';
import { analyzeUrlHeuristically, extractUrls } from './services/riskEngine';

const MOCK_INBOX = [
  { sender: "+1 405-221-3941", message: "Your Netflix subscription has expired. Renew now at http://netflix-secure-update.com" },
  { sender: "FedEx", message: "Package delivery pending. Confirm your address here: https://bit.ly/fedex-package-2024" },
  { sender: "HDFC Bank", message: "URGENT: Your account access is restricted. Complete KYC: http://hdfc-verify.xyz" },
  { sender: "Amazon", message: "OTP for your order #402-192 is 482910. Do not share this with anyone." },
  { sender: "Gov-Tax", message: "You are eligible for a tax refund of $492. Claim now: http://refund-claim.gov-tax.cc" }
];

const DEFAULT_USER: User = {
  name: "Secure User",
  email: "user@scamshield.secure"
};

const App: React.FC = () => {
  const [user] = useState<User>(DEFAULT_USER);
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.PROTECTION);
  const [isProtectionOn, setIsProtectionOn] = useState(true);
  const [alerts, setAlerts] = useState<SmsAlert[]>([]);
  const [blockedNumbers, setBlockedNumbers] = useState<BlockedNumber[]>([]);
  const [activeOverlay, setActiveOverlay] = useState<SmsAlert | null>(null);
  const [history, setHistory] = useState<ScamResult[]>([]);

  // Simulation: Trigger a scam alert
  const processMessage = useCallback((sender: string, message: string, showAlert: boolean = true) => {
    const urls = extractUrls(message);
    if (urls.length === 0) return;

    const mainUrl = urls[0];
    const analysis = analyzeUrlHeuristically(mainUrl, message);

    if (analysis.riskScore >= 70) {
      const newAlert: SmsAlert = {
        id: Math.random().toString(36).substr(2, 9),
        sender,
        message,
        url: mainUrl,
        riskScore: analysis.riskScore,
        category: analysis.category,
        timestamp: Date.now(),
        isMarkedSafe: false
      };
      
      setAlerts(prev => {
        // Prevent duplicate alerts for simulation
        if (prev.some(a => a.message === message)) return prev;
        return [newAlert, ...prev];
      });

      if (showAlert && isProtectionOn) {
        setActiveOverlay(newAlert);
        // Auto dismiss overlay after 12s
        setTimeout(() => {
          setActiveOverlay(curr => curr?.id === newAlert.id ? null : curr);
        }, 12000);
      }
    }
  }, [isProtectionOn]);

  const handleScanDevice = () => {
    MOCK_INBOX.forEach(msg => {
      processMessage(msg.sender, msg.message, false);
    });
    setActiveTab(ActiveTab.ALERTS);
  };

  const blockNumber = (num: string) => {
    if (!blockedNumbers.some(b => b.number === num)) {
      setBlockedNumbers(prev => [{ number: num, timestamp: Date.now() }, ...prev]);
    }
    setActiveOverlay(null);
  };

  const markSafe = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isMarkedSafe: true } : a));
    setActiveOverlay(null);
  };

  const renderTab = () => {
    switch (activeTab) {
      case ActiveTab.PROTECTION:
        return (
          <ProtectionTab 
            isOn={isProtectionOn} 
            onToggle={() => setIsProtectionOn(!isProtectionOn)} 
            onSimulate={() => processMessage("+91 98765 43210", "URGENT: Your ICICI bank account is blocked. Verify KYC now to avoid closure: http://icici-bank-kyc.xyz/verify")}
            onScanDevice={handleScanDevice}
          />
        );
      case ActiveTab.CHECKER:
        return <UrlCheckerTab history={history} onNewHistory={(res) => setHistory(prev => [res, ...prev])} />;
      case ActiveTab.ALERTS:
        return <AlertsTab alerts={alerts} onMarkSafe={markSafe} onBlock={blockNumber} />;
      case ActiveTab.BLOCKED:
        return (
          <BlockedTab 
            list={blockedNumbers} 
            onUnblock={(num) => setBlockedNumbers(prev => prev.filter(b => b.number !== num))}
            onAdd={(num) => setBlockedNumbers(prev => [{ number: num, timestamp: Date.now() }, ...prev])}
          />
        );
      case ActiveTab.SETTINGS:
        return <SettingsTab user={user} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-900 overflow-hidden relative border-x border-slate-800 shadow-2xl">
      {/* Top Banner */}
      <div className="bg-slate-900/80 backdrop-blur-md pt-10 pb-4 px-6 border-b border-slate-800 flex justify-between items-center shrink-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/30">
            <Shield className="w-6 h-6 text-white fill-current" />
          </div>
          <div>
            <h1 className="text-lg font-black text-white tracking-tight leading-none">ScamShield</h1>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-1">Status: Protected</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
            {isProtectionOn ? (
              <span className="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></span>
            ) : (
              <span className="flex h-2 w-2 rounded-full bg-slate-600"></span>
            )}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto hide-scrollbar bg-slate-900">
        {renderTab()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-slate-900/90 backdrop-blur-md border-t border-slate-800 pb-8 pt-2 px-2 shrink-0 z-40">
        <div className="flex justify-around items-center">
          <NavBtn 
            active={activeTab === ActiveTab.PROTECTION} 
            onClick={() => setActiveTab(ActiveTab.PROTECTION)} 
            icon={<Shield className="w-5 h-5" />} 
            label="Home" 
          />
          <NavBtn 
            active={activeTab === ActiveTab.CHECKER} 
            onClick={() => setActiveTab(ActiveTab.CHECKER)} 
            icon={<Search className="w-5 h-5" />} 
            label="Check" 
          />
          <NavBtn 
            active={activeTab === ActiveTab.ALERTS} 
            onClick={() => setActiveTab(ActiveTab.ALERTS)} 
            icon={<AlertTriangle className="w-5 h-5" />} 
            label="Alerts" 
            badge={alerts.filter(a => !a.isMarkedSafe).length}
          />
          <NavBtn 
            active={activeTab === ActiveTab.BLOCKED} 
            onClick={() => setActiveTab(ActiveTab.BLOCKED)} 
            icon={<UserX className="w-5 h-5" />} 
            label="Blocked" 
          />
          <NavBtn 
            active={activeTab === ActiveTab.SETTINGS} 
            onClick={() => setActiveTab(ActiveTab.SETTINGS)} 
            icon={<Settings className="w-5 h-5" />} 
            label="Menu" 
          />
        </div>
      </nav>

      {/* Overlay Alert Modal */}
      {activeOverlay && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <div className="w-full bg-gradient-to-br from-red-600 to-red-900 rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center">
                  <ShieldAlert className="w-10 h-10 text-white animate-pulse" />
                </div>
                <button onClick={() => setActiveOverlay(null)} className="text-white/40 hover:text-white transition-colors">
                    <X className="w-8 h-8" />
                </button>
              </div>
              
              <h2 className="text-2xl font-black text-white mb-2 uppercase italic tracking-tighter">
                🚨 {activeOverlay.riskScore}% {activeOverlay.category} ALERT
              </h2>
              
              <div className="bg-black/20 rounded-[1.5rem] p-5 mb-6 border border-white/5">
                <p className="text-xs text-red-100 font-bold uppercase tracking-widest mb-1">Sender ID: {activeOverlay.sender}</p>
                <p className="text-sm text-white/90 font-medium mb-3 leading-relaxed">"{activeOverlay.message}"</p>
                <div className="text-[10px] bg-red-950/60 text-red-200 p-3 rounded-xl break-all font-mono border border-white/5">
                  TARGET: {activeOverlay.url}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => blockNumber(activeOverlay.sender)}
                  className="bg-white text-red-700 font-bold py-4 rounded-2xl hover:bg-red-50 transition-all shadow-lg active:scale-95"
                >
                  BLOCK SENDER
                </button>
                <button 
                   onClick={() => markSafe(activeOverlay.id)}
                   className="bg-red-500/30 text-white font-bold py-4 rounded-2xl hover:bg-red-500/40 transition-all active:scale-95"
                >
                  IGNORE
                </button>
              </div>
              <p className="text-center text-red-200/40 text-[9px] mt-6 uppercase font-bold tracking-[0.2em]">
                Auto-closing soon
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface NavBtnProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}

const NavBtn: React.FC<NavBtnProps> = ({ active, onClick, icon, label, badge }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all relative ${active ? 'text-red-500' : 'text-slate-500 hover:text-slate-300'}`}
  >
    <div className={`p-1.5 rounded-xl transition-colors ${active ? 'bg-red-500/10' : ''}`}>
      {icon}
    </div>
    <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
    {badge && badge > 0 && (
      <span className="absolute top-0 right-0 bg-red-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-slate-900 font-black">
        {badge}
      </span>
    )}
  </button>
);

export default App;
