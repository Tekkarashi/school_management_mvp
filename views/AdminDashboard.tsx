
import React from 'react';
import { Bell, Users, UserCheck, Plus, ListFilter, CalendarCheck, AlertCircle, Clock } from 'lucide-react';
import { User, UserRole } from '../types';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

interface AdminDashboardProps {
  user: User;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-24">
      {/* Header - Compact */}
      <div className="flex justify-between items-center px-6 pt-6 pb-4 bg-white sticky top-0 z-30 border-b border-gray-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D7DFC" strokeWidth="2.5">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2v-5" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-black text-gray-900 leading-tight">{user.school}</h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Admin Control</p>
          </div>
        </div>
        <div className="relative">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100 active:scale-90 transition-transform cursor-pointer">
            <Bell size={20} className="text-gray-800" />
            <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-black border-2 border-white rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Stats Grid - Tighter Spacing */}
      <div className="px-6 grid grid-cols-2 gap-3 mt-6">
        <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
          <Users size={20} className="text-blue-600 mb-2" />
          <p className="text-[9px] font-black text-gray-400 tracking-widest uppercase">Students</p>
          <h3 className="text-2xl font-black text-gray-900">500</h3>
        </div>
        <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
          <div className="w-5 h-5 bg-green-500 rounded-sm mb-2 shadow-sm shadow-green-100"></div>
          <p className="text-[9px] font-black text-gray-400 tracking-widest uppercase">Classes</p>
          <h3 className="text-2xl font-black text-gray-900">10</h3>
        </div>
        <div className="col-span-2 bg-white border border-gray-100 p-4 rounded-2xl flex justify-between items-center shadow-sm">
          <div>
            <UserCheck size={24} className="text-red-500 mb-1" />
            <p className="text-[9px] font-black text-gray-400 tracking-widest uppercase">Staff Count</p>
            <h3 className="text-2xl font-black text-gray-900">12</h3>
          </div>
          <div className="bg-green-50 text-green-600 px-3 py-1.5 rounded-full text-[10px] font-black border border-green-100 uppercase">
            +2 this term
          </div>
        </div>
      </div>

      {/* Quick Actions - Compact Heights */}
      <div className="px-6 mt-8">
        <h2 className="text-lg font-black mb-4 tracking-tight text-gray-900">Quick Actions</h2>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/students/add')}
            className="flex-1 h-28 bg-blue-600 rounded-2xl flex flex-col items-center justify-center gap-2 text-white shadow-lg shadow-blue-100 active:scale-95 transition-transform"
          >
            <div className="bg-white/20 p-2 rounded-xl">
              <Plus size={20} />
            </div>
            <span className="text-[11px] font-black uppercase tracking-tight">Add Student</span>
          </button>
          <button 
            onClick={() => navigate('/results')}
            className="flex-1 h-28 bg-white border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-900 shadow-sm active:scale-95 transition-transform"
          >
            <div className="bg-blue-50 p-2 rounded-xl">
              <ListFilter size={20} className="text-blue-600" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-tight">View Result</span>
          </button>
          <button 
            onClick={() => navigate('/attendance')}
            className="flex-1 h-28 bg-white border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-900 shadow-sm active:scale-95 transition-transform"
          >
            <div className="bg-blue-50 p-2 rounded-xl">
              <CalendarCheck size={20} className="text-blue-600" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-tight">Attendance</span>
          </button>
        </div>
      </div>

      {/* Attendance Alerts - Scaled Down */}
      <div className="px-6 mt-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-black tracking-tight text-gray-900">System Alerts</h2>
          <button className="text-blue-600 text-[10px] font-black uppercase tracking-widest">History</button>
        </div>
        <div className="space-y-3">
          <div className="bg-white border border-gray-100 p-4 rounded-xl flex items-center gap-4 shadow-sm active:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle size={20} className="text-red-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-black text-sm text-gray-900">SS3 Alpha Absence</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase">5 marked absent today</p>
            </div>
            <span className="text-[8px] text-gray-300 font-black uppercase tracking-widest">10m ago</span>
          </div>
          <div className="bg-white border border-gray-100 p-4 rounded-xl flex items-center gap-4 shadow-sm active:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <Clock size={20} className="text-orange-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-black text-sm text-gray-900">Clock-in Delay</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Mrs. Adebayo (JSS1 Maths)</p>
            </div>
            <span className="text-[8px] text-gray-300 font-black uppercase tracking-widest">1h ago</span>
          </div>
        </div>
      </div>

      {/* Sync Status - Bottom Centered */}
      <div className="flex items-center justify-center gap-2 mt-8 opacity-40">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
        <span className="text-[9px] font-black uppercase tracking-widest">Live: Last Sync 2m ago</span>
      </div>

      <BottomNav role={UserRole.ADMIN} />
    </div>
  );
};

export default AdminDashboard;
