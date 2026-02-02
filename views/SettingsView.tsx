
import React, { useState, useEffect } from 'react';
import { ChevronLeft, User, RefreshCcw, WifiOff, Bell, HelpCircle, ChevronRight, LogOut, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { User as UserType, UserRole } from '../types';

interface SettingsViewProps {
  user: UserType;
  onLogout: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  
  // Toggles State
  const [offlineMode, setOfflineMode] = useState(() => localStorage.getItem('offlineMode') === 'true');
  const [notifications, setNotifications] = useState(() => localStorage.getItem('notifications') === 'true');
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    localStorage.setItem('offlineMode', String(offlineMode));
  }, [offlineMode]);

  useEffect(() => {
    localStorage.setItem('notifications', String(notifications));
  }, [notifications]);

  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="px-6 pt-10 pb-6 flex items-center justify-center border-b border-gray-50 relative bg-white sticky top-0 z-20">
        <button 
          onClick={() => navigate('/')} 
          className="absolute left-6 text-blue-600 p-1 -ml-1 active:bg-blue-50 rounded-full transition-colors"
        >
          <ChevronLeft size={28} />
        </button>
        <h1 className="text-xl font-black">Settings</h1>
      </div>

      {/* User Header */}
      <div className="px-6 py-10 flex items-center gap-6 border-b border-gray-50">
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white relative overflow-hidden shadow-lg shadow-blue-50">
          <User size={50} className="mb-[-15px]" />
        </div>
        <div>
          <h2 className="text-2xl font-black">{user.name}</h2>
          <p className="text-sm font-bold text-blue-500 uppercase tracking-tighter">{user.role === UserRole.ADMIN ? 'Principal' : 'Senior Teacher'}, {user.school}</p>
          <div className="mt-1 flex items-center gap-2">
             <ShieldCheck size={14} className="text-green-500" />
             <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Verified Account</span>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="px-6 mt-10">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-8">Data & Connectivity</h3>
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-50">
               <RefreshCcw size={24} className={isSyncing ? 'animate-spin' : ''} />
            </div>
            <div className="flex-1">
               <h4 className="font-black text-base">Manual Data Sync</h4>
               <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Last synced: 2 mins ago</p>
            </div>
            <button 
              onClick={handleManualSync}
              disabled={isSyncing}
              className="bg-blue-600 text-white px-5 py-3 rounded-xl text-xs font-black tracking-tight shadow-lg shadow-blue-50 disabled:opacity-50 transition-all active:scale-95"
            >
              {isSyncing ? 'Syncing...' : 'Sync Now'}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 border border-gray-50">
               <WifiOff size={24} />
            </div>
            <div className="flex-1">
               <h4 className="font-black text-base">Offline Mode</h4>
               <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Work without internet connection</p>
            </div>
            <button 
              onClick={() => setOfflineMode(!offlineMode)}
              className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${offlineMode ? 'bg-blue-600 justify-end' : 'bg-gray-200 justify-start'}`}
            >
               <div className="w-6 h-6 bg-white rounded-full shadow-sm"></div>
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 mt-12">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-8">Preferences</h3>
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-50">
               <Bell size={24} />
            </div>
            <div className="flex-1">
               <h4 className="font-black text-base">Push Notifications</h4>
               <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Alerts for absence and results</p>
            </div>
            <button 
              onClick={() => setNotifications(!notifications)}
              className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${notifications ? 'bg-blue-600 justify-end' : 'bg-gray-200 justify-start'}`}
            >
               <div className="w-6 h-6 bg-white rounded-full shadow-sm"></div>
            </button>
          </div>

          <div 
            className="flex items-center gap-4 cursor-pointer active:opacity-60 transition-opacity"
            onClick={() => window.open('https://ai.google.dev/gemini-api/docs/billing', '_blank')}
          >
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 border border-gray-50">
               <HelpCircle size={24} />
            </div>
            <div className="flex-1">
               <h4 className="font-black text-base">Help & Support</h4>
               <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Contact Classkeep Support</p>
            </div>
            <ChevronRight className="text-gray-200" size={24} />
          </div>
        </div>
      </div>

      <div className="px-6 mt-20">
        <button 
          onClick={onLogout}
          className="w-full h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center gap-4 font-black text-xl border border-red-100 shadow-sm active:scale-95 transition-transform"
        >
          <LogOut size={28} /> Log Out
        </button>
      </div>

      <div className="flex flex-col items-center gap-2 mt-12 mb-8 opacity-40">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
            <span className="text-black text-[10px] font-black uppercase tracking-widest">System Operational</span>
          </div>
          <p className="text-gray-400 text-[8px] font-bold uppercase tracking-widest">Classkeep Mobile v1.0.4 - Nigeria</p>
      </div>
    </div>
  );
};

export default SettingsView;
