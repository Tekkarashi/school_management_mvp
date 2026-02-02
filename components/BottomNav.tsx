
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, ClipboardList, CheckSquare, Settings } from 'lucide-react';
import { UserRole } from '../types';

interface BottomNavProps {
  role: UserRole;
}

const BottomNav: React.FC<BottomNavProps> = ({ role }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-100 px-2 py-3 flex justify-between items-center z-50">
      <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 flex-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
        <Home size={20} />
        <span className="text-[8px] font-black uppercase tracking-tight">Home</span>
      </NavLink>
      
      <NavLink to="/students" className={({ isActive }) => `flex flex-col items-center gap-1 flex-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
        <Users size={20} />
        <span className="text-[8px] font-black uppercase tracking-tight">Students</span>
      </NavLink>
      
      <NavLink to="/results" className={({ isActive }) => `flex flex-col items-center gap-1 flex-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
        <ClipboardList size={20} />
        <span className="text-[8px] font-black uppercase tracking-tight">Results</span>
      </NavLink>

      <NavLink to="/attendance" className={({ isActive }) => `flex flex-col items-center gap-1 flex-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
        <CheckSquare size={20} />
        <span className="text-[8px] font-black uppercase tracking-tight">Attend.</span>
      </NavLink>

      <NavLink to="/settings" className={({ isActive }) => `flex flex-col items-center gap-1 flex-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
        <Settings size={20} />
        <span className="text-[8px] font-black uppercase tracking-tight">Settings</span>
      </NavLink>
    </div>
  );
};

export default BottomNav;
