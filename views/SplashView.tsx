
import React from 'react';

const SplashView: React.FC = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-white">
      <div className="bg-blue-600 p-8 rounded-[40px] shadow-2xl shadow-blue-200 mb-10">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2v-5" />
        </svg>
      </div>
      <h1 className="text-5xl font-black text-black tracking-tight mb-4">Classkeep</h1>
      <p className="text-gray-400 font-semibold text-lg">Empowering Education Everywhere</p>
      
      <div className="absolute bottom-12 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">School Management System V1.0</span>
        </div>
        <p className="text-gray-300 text-[10px] font-medium uppercase tracking-tighter">Designed for Nigeria</p>
      </div>
    </div>
  );
};

export default SplashView;
