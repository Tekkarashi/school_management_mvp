
import React, { useState, useMemo } from 'react';
import { ChevronLeft, Search, Plus, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DB } from '../database';

const StudentDirectory: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  const students = useMemo(() => DB.getStudents(), []);

  const filteredStudents = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return students;
    return students.filter(s => 
      s.firstName.toLowerCase().includes(term) || 
      s.lastName.toLowerCase().includes(term) ||
      s.admissionNumber.toLowerCase().includes(term) ||
      s.class.toLowerCase().includes(term)
    );
  }, [searchTerm, students]);

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="px-6 pt-10 pb-6 flex items-center gap-6">
        <button 
          onClick={() => navigate('/')} 
          className="text-blue-600 p-1 -ml-1 active:bg-blue-50 rounded-full transition-colors"
        >
          <ChevronLeft size={28} />
        </button>
        <span className="text-xl font-bold text-blue-600">Home</span>
      </div>

      <div className="px-6 mb-8">
        <h1 className="text-4xl font-black mb-2">Student Directory</h1>
        <p className="text-gray-400 font-medium">Total: {students.length} Students</p>
      </div>

      <div className="px-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-medium"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
          <div className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 flex-shrink-0">
            All Classes
            <ChevronLeft size={16} className="-rotate-90" />
          </div>
          <div className="bg-gray-50 text-black px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 flex-shrink-0">
            Gender
            <ChevronLeft size={16} className="-rotate-90" />
          </div>
          <div className="bg-gray-50 text-black px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 flex-shrink-0">
            Session
            <ChevronLeft size={16} className="-rotate-90" />
          </div>
        </div>
      </div>

      <div className="mt-8 px-6 space-y-6">
        {filteredStudents.length > 0 ? (
          filteredStudents.map(student => (
            <div 
              key={student.id} 
              className="flex items-center gap-4 cursor-pointer p-2 -m-2 rounded-2xl active:bg-gray-50 transition-colors"
              onClick={() => navigate(`/students/${student.id}`)}
            >
              <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-black text-lg uppercase">
                {student.firstName[0]}{student.lastName[0]}
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-black leading-tight">{student.firstName} {student.lastName}</h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">ID: {student.admissionNumber} - {student.class}</p>
              </div>
              <ChevronRight className="text-gray-300" size={24} />
            </div>
          ))
        ) : (
          <div className="py-20 text-center">
            <p className="text-gray-400 font-bold">No students found matching your search.</p>
          </div>
        )}
      </div>

      <button 
        onClick={() => navigate('/students/add')}
        className="fixed bottom-24 right-6 w-16 h-16 bg-blue-600 rounded-full text-white shadow-2xl shadow-blue-300 flex items-center justify-center z-50 transition-transform active:scale-90"
      >
        <Plus size={36} />
      </button>
    </div>
  );
};

export default StudentDirectory;
