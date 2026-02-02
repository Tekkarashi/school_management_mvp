
import React from 'react';
import { Bell, User as UserIcon, Plus, Cloud } from 'lucide-react';
import { User, UserRole } from '../types';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

interface TeacherDashboardProps {
  user: User;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header - Compact */}
      <div className="flex justify-between items-center px-6 pt-8 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-md overflow-hidden border-2 border-white">
            <UserIcon size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900 leading-tight">Dashboard</h1>
            <p className="text-xs font-medium text-gray-500">Welcome, {user.name}</p>
          </div>
        </div>
        <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center relative border border-blue-100">
          <Bell size={20} className="text-black" />
          <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-black rounded-full border border-white"></div>
        </div>
      </div>

      {/* Today's Attendance Card */}
      <div className="px-5 mt-2">
        <div className="bg-white border border-gray-100 rounded-[24px] p-5 shadow-lg shadow-gray-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-black text-gray-900 tracking-tight">Today’s Attendance</h3>
            <div className="bg-green-50 text-green-600 px-3 py-1.5 rounded-lg text-[9px] font-black tracking-tight border border-green-100 uppercase">
               Live Update
            </div>
          </div>
          
          <div className="flex items-end justify-between mb-3">
            <span className="text-3xl font-black text-gray-900">85%</span>
            <span className="text-[10px] font-bold text-gray-400">77/90 Students Present</span>
          </div>
          
          <div className="w-full h-2.5 bg-blue-50 rounded-full overflow-hidden mb-3">
            <div className="bg-blue-600 h-full rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
          </div>

          <div className="flex items-center gap-2 text-[8px] font-black text-gray-400 uppercase tracking-widest">
            <Cloud size={12} className="text-blue-500" />
            Synced with central server
          </div>
        </div>
      </div>

      {/* Your Classes Grid */}
      <div className="px-5 mt-6">
        <h2 className="text-lg font-black text-gray-900 tracking-tight mb-3">Your Classes</h2>
        <div className="grid grid-cols-2 gap-3">
          <div onClick={() => navigate('/attendance')} className="relative h-28 rounded-[20px] overflow-hidden group cursor-pointer active:scale-95 transition-transform">
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=300&auto=format&fit=crop" alt="JSS 1A" className="absolute inset-0 w-full h-full object-cover brightness-[0.4]" />
            <div className="absolute inset-0 p-3 flex flex-col justify-center items-center text-center">
              <h4 className="text-white font-black text-lg">JSS 1A</h4>
              <p className="text-white/80 text-[8px] font-black uppercase tracking-widest mt-0.5">15 Students</p>
            </div>
          </div>
          <div onClick={() => navigate('/attendance')} className="relative h-28 rounded-[20px] overflow-hidden group cursor-pointer active:scale-95 transition-transform">
            <img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=300&auto=format&fit=crop" alt="JSS 1B" className="absolute inset-0 w-full h-full object-cover brightness-[0.4]" />
            <div className="absolute inset-0 p-3 flex flex-col justify-center items-center text-center">
              <h4 className="text-white font-black text-lg">JSS 1B</h4>
              <p className="text-white/80 text-[8px] font-black uppercase tracking-widest mt-0.5">30 Students</p>
            </div>
          </div>
          <div onClick={() => navigate('/attendance')} className="relative h-28 rounded-[20px] overflow-hidden group cursor-pointer active:scale-95 transition-transform">
            <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=300&auto=format&fit=crop" alt="SSS 2B" className="absolute inset-0 w-full h-full object-cover brightness-[0.4]" />
            <div className="absolute inset-0 p-3 flex flex-col justify-center items-center text-center">
              <h4 className="text-white font-black text-lg">SSS 2B</h4>
              <p className="text-white/80 text-[8px] font-black uppercase tracking-widest mt-0.5">30 Students</p>
            </div>
          </div>
          <div className="h-28 rounded-[20px] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 bg-gray-50/50 cursor-pointer active:scale-95 transition-transform">
            <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white">
              <Plus size={20} />
            </div>
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Add Class</span>
          </div>
        </div>
      </div>

      {/* Alerts - Compact */}
      <div className="px-5 mt-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-black text-gray-900 tracking-tight">Attendance Alerts</h2>
          <button className="text-blue-600 text-xs font-black uppercase tracking-widest">View All</button>
        </div>
        <div className="space-y-3">
          <div onClick={() => navigate('/insights/1')} className="bg-white border border-gray-100 rounded-xl flex items-center gap-3 cursor-pointer active:bg-gray-50 transition-all shadow-sm relative overflow-hidden h-16">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-black text-xs ml-4 shrink-0">
              CO
            </div>
            <div className="flex-1">
              <h4 className="font-black text-sm text-gray-900">Chinedu Okafor</h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tight">JSS 1A - 88% Attendance</p>
            </div>
          </div>
          <div onClick={() => navigate('/insights/2')} className="bg-white border border-gray-100 rounded-xl flex items-center gap-3 cursor-pointer active:bg-gray-50 transition-all shadow-sm relative overflow-hidden h-16">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-black text-xs ml-4 shrink-0">
              AY
            </div>
            <div className="flex-1">
              <h4 className="font-black text-sm text-gray-900">Amina Yusuf</h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tight">JSS 1A - 69% Attendance</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNav role={UserRole.TEACHER} />
    </div>
  );
};

export default TeacherDashboard;
