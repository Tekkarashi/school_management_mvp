
import React from 'react';
import { ChevronLeft, Edit2, User, Phone, MapPin, ClipboardList, GraduationCap } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { DB } from '../database';

const StudentProfile: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const student = DB.getStudent(id || '');

  if (!student) return <div className="p-10 text-center font-bold">Student not found</div>;

  const fullName = `${student.firstName} ${student.lastName}`;

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="px-6 pt-10 pb-6 flex justify-between items-center bg-white sticky top-0 z-20">
        <button 
          onClick={() => navigate('/students')} 
          className="text-blue-600 p-1 -ml-1 active:bg-blue-50 rounded-full"
        >
          <ChevronLeft size={28} />
        </button>
        <span className="text-xl font-black text-gray-900">Student Profile</span>
        <button className="text-gray-900 p-1">
          <Edit2 size={24} />
        </button>
      </div>

      <div className="flex flex-col items-center mt-6">
        <div className="w-32 h-32 bg-blue-500 rounded-full flex items-center justify-center text-white relative shadow-xl overflow-hidden border-4 border-white">
          <User size={80} className="mb-[-20px]" />
        </div>
        <h2 className="text-2xl font-black mt-6 text-gray-900">{fullName}</h2>
        <p className="text-xs text-gray-400 font-bold tracking-tight mt-2">ID: {student.admissionNumber}</p>
        
        <div className="mt-4 bg-blue-50 text-blue-600 px-6 py-2.5 rounded-full text-sm font-black border border-blue-100 uppercase tracking-tight">
           {student.class} - {student.isAlumni ? 'ALUMNI' : 'ACTIVE'}
        </div>
      </div>

      <div className="px-6 mt-10">
        <div className="bg-blue-600 rounded-[28px] p-6 text-white relative shadow-xl shadow-blue-100">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Term Attendance</p>
              <h3 className="text-4xl font-black flex items-baseline gap-2">
                {student.attendanceRate}%
                <span className="text-sm font-bold opacity-70">Target: 90%</span>
              </h3>
            </div>
            <div className="bg-white/20 p-2.5 rounded-xl">
              <ClipboardList size={22} />
            </div>
          </div>
          <div className="w-full bg-white/20 h-2.5 rounded-full mt-6 overflow-hidden border border-white/5">
            <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${student.attendanceRate}%` }}></div>
          </div>
        </div>
      </div>

      <div className="px-6 mt-10">
        <h3 className="text-xl font-black mb-4 text-gray-900 tracking-tight">Personal Information</h3>
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-4 p-4 border-b border-gray-50">
             <User size={20} className="text-gray-400 shrink-0" />
             <div className="flex-1 flex justify-between items-center">
               <p className="text-sm font-bold text-gray-500">Age</p>
               <p className="text-sm font-black text-gray-900">{student.age} years</p>
             </div>
          </div>
          <div className="flex items-center gap-4 p-4 border-b border-gray-50">
             <GraduationCap size={20} className="text-gray-400 shrink-0" />
             <div className="flex-1 flex justify-between items-center">
               <p className="text-sm font-bold text-gray-500">Gender</p>
               <p className="text-sm font-black text-gray-900">{student.gender}</p>
             </div>
          </div>
          <div className="flex items-start gap-4 p-4">
             <MapPin size={20} className="text-gray-400 shrink-0 mt-0.5" />
             <div className="flex-1 flex justify-between items-start">
               <p className="text-sm font-bold text-gray-500 shrink-0">Address</p>
               <p className="text-sm font-black text-gray-900 leading-snug text-right ml-8">{student.address}</p>
             </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white/80 backdrop-blur-md p-6 flex gap-4 z-50">
        <button className="flex-1 h-14 bg-blue-600 rounded-2xl text-white font-black text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-100 active:scale-95 transition-transform">
          <Phone size={20} fill="currentColor" />
          Contact Parent
        </button>
        <button 
          onClick={() => navigate(`/insights/${student.id}`)}
          className="flex-1 h-14 bg-blue-50 rounded-2xl text-blue-600 font-black text-base flex items-center justify-center gap-2 active:scale-95 transition-transform border border-blue-100"
        >
          <ClipboardList size={20} />
          Report Card
        </button>
      </div>
    </div>
  );
};

export default StudentProfile;
