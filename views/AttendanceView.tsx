
import React, { useState, useMemo } from 'react';
import { ChevronLeft, Calendar, Search, Cloud, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DB } from '../database';
import { AttendanceRecord } from '../types';

const AttendanceView: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  const allStudents = useMemo(() => DB.getStudents().filter(s => s.class === 'JSS 1 Alpha'), []);
  const [attendance, setAttendance] = useState<Record<string, 'P' | 'A'>>({});

  const filteredStudents = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return allStudents;
    return allStudents.filter(s => 
      s.firstName.toLowerCase().includes(term) || 
      s.lastName.toLowerCase().includes(term) || 
      s.admissionNumber.toLowerCase().includes(term)
    );
  }, [searchTerm, allStudents]);

  const toggleAttendance = (id: string, status: 'P' | 'A') => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  const handleSave = () => {
    const date = new Date().toISOString().split('T')[0];
    const records: AttendanceRecord[] = Object.entries(attendance).map(([studentId, status]) => ({
      id: Math.random().toString(36).substr(2, 9),
      studentId,
      date,
      status: status === 'P' ? 'PRESENT' : 'ABSENT'
    }));

    DB.saveAttendance(records);
    alert('Register saved successfully!');
    navigate('/');
  };

  const markedCount = Object.keys(attendance).length;

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <div className="px-6 pt-6 pb-4 flex justify-between items-center bg-white sticky top-0 z-20 border-b border-gray-50 shadow-sm">
        <button 
          onClick={() => navigate('/')} 
          className="text-blue-600 p-1 -ml-1 active:bg-blue-50 rounded-lg transition-all"
        >
          <ChevronLeft size={28} />
        </button>
        <div className="text-center">
            <h1 className="text-lg font-black leading-tight text-gray-900">JSS 1 Alpha</h1>
            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mt-0.5">Daily Register</p>
        </div>
        <button className="text-blue-600 p-1 -mr-1">
          <Calendar size={24} />
        </button>
      </div>

      <div className="px-6 flex gap-3 mt-6">
        <div className="flex-1 bg-white border border-gray-100 rounded-xl p-3 text-center shadow-sm">
           <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Total</p>
           <h3 className="text-2xl font-black text-gray-900">{allStudents.length}</h3>
        </div>
        <div className="flex-1 bg-white border border-gray-100 rounded-xl p-3 text-center shadow-sm">
           <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Marked</p>
           <h3 className="text-2xl font-black text-blue-600">{markedCount}<span className="text-gray-200 text-sm font-bold">/{allStudents.length}</span></h3>
        </div>
      </div>

      <div className="px-6 mt-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-sm text-gray-900"
          />
        </div>
      </div>

      <div className="px-6 mt-8 pb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-black tracking-tight text-gray-900">Roll Call</h2>
          </div>
          <button 
            className="text-blue-600 font-black text-[9px] uppercase tracking-widest border border-blue-100 px-3 py-1.5 rounded-lg"
            onClick={() => {
              const all: Record<string, 'P' | 'A'> = {};
              allStudents.forEach(s => all[s.id] = 'P');
              setAttendance(all);
            }}
          >
            Mark All Present
          </button>
        </div>

        <div className="space-y-3">
          {filteredStudents.map((student) => {
            const status = attendance[student.id];
            return (
              <div 
                key={student.id}
                className="p-4 rounded-[24px] border flex items-center gap-4 bg-white border-gray-100 shadow-sm"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-lg uppercase">
                  {student.firstName[0]}{student.lastName[0]}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-black text-gray-900 leading-tight">{student.firstName} {student.lastName}</h4>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">
                    ID: {student.admissionNumber}
                  </p>
                </div>
                <div className="bg-gray-100 rounded-xl p-1 flex gap-1">
                  <button 
                    onClick={() => toggleAttendance(student.id, 'P')}
                    className={`w-9 h-9 rounded-lg font-black text-xs flex items-center justify-center transition-all ${status === 'P' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400'}`}
                  >P</button>
                  <button 
                    onClick={() => toggleAttendance(student.id, 'A')}
                    className={`w-9 h-9 rounded-lg font-black text-xs flex items-center justify-center transition-all ${status === 'A' ? 'bg-red-500 text-white shadow-md' : 'text-gray-400'}`}
                  >A</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white/95 backdrop-blur-md p-5 border-t border-gray-100 z-50">
        <div className="flex items-center gap-4">
           <button className="bg-blue-50 p-4 rounded-xl text-blue-600">
             <Cloud size={24} />
           </button>
           <button 
             onClick={handleSave}
             className="flex-1 h-14 bg-blue-600 rounded-xl text-white font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-100 active:scale-95 transition-transform"
           >
             Save Register <CheckCircle size={20} />
           </button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceView;
