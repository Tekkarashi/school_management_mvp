
import React, { useState, useEffect } from 'react';
import { AtSign, Lock, Eye, ArrowRight, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';
import { DB } from '../database';
import { User, UserRole } from '../types';

interface LoginViewProps {
  onLogin: (user: User) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@school.ng');
  const [password, setPassword] = useState('password');
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.ADMIN);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (selectedRole === UserRole.ADMIN) {
      setEmail('admin@school.ng');
    } else {
      setEmail('teacher@school.ng');
    }
  }, [selectedRole]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); 
      const foundUser = await DB.login(email, password);
      
      if (foundUser && foundUser.role === selectedRole) {
        onLogin(foundUser);
      } else {
        throw new Error("Invalid credentials or role mismatch.");
      }
    } catch (err: any) {
      setError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-8 pt-12">
      <span className="text-lg font-bold mb-8">Sign In</span>
      
      <div className="bg-blue-600 p-5 rounded-[24px] shadow-xl shadow-blue-100 mb-12">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2v-5" />
        </svg>
      </div>

      <h2 className="text-3xl font-black mb-2">Welcome back!</h2>
      <p className="text-gray-500 font-medium mb-10 text-center">Access your school dashboard</p>

      <div className="bg-gray-100 p-1.5 rounded-2xl flex items-center mb-8 w-full">
        <button 
          type="button"
          onClick={() => setSelectedRole(UserRole.ADMIN)}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${selectedRole === UserRole.ADMIN ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}
        >
          <ShieldCheck size={18} /> Admin
        </button>
        <button 
          type="button"
          onClick={() => setSelectedRole(UserRole.TEACHER)}
          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${selectedRole === UserRole.TEACHER ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Teacher
        </button>
      </div>

      {error && (
        <div className="w-full bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 mb-6 animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="text-red-500 shrink-0" size={20} />
          <p className="text-red-600 text-xs font-bold leading-tight">{error}</p>
        </div>
      )}

      <form onSubmit={handleLogin} className="w-full space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-700">Email or Phone Number</label>
          <div className="relative">
            <AtSign className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${email ? 'text-blue-500' : 'text-gray-400'}`} size={20} />
            <input 
              type="text" 
              value={email}
              disabled={isLoading}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="08012345678"
              className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none text-gray-800 font-medium transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-gray-700">Password</label>
            <button type="button" className="text-xs font-bold text-blue-500">Forgot Password?</button>
          </div>
          <div className="relative">
            <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${password ? 'text-blue-500' : 'text-gray-400'}`} size={20} />
            <input 
              type={showPassword ? "text" : "password"}
              value={password}
              disabled={isLoading}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-14 pl-12 pr-12 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none text-gray-800 tracking-widest transition-all"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500"
            >
              <Eye size={20} />
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full h-14 bg-blue-600 rounded-xl text-white font-bold flex items-center justify-center gap-3 shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" size={24} />
          ) : (
            <>Login <ArrowRight size={20} /></>
          )}
        </button>
      </form>

      <div className="mt-12 text-center space-y-10 mb-8">
        <p className="text-gray-400 text-sm font-medium">
          Don't have an account? <br/>
          <span className="text-black font-bold">Contact your school administrator.</span>
        </p>

        <div className="flex flex-col items-center gap-1 opacity-60">
          <span className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase">Powered By</span>
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-blue-500" fill="currentColor" fillOpacity="0.2" />
            <span className="text-xl font-black text-black">Classkeep</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
