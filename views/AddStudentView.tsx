
import React, { useState } from 'react';
import { ChevronLeft, Save, User, MapPin, Hash, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DB } from '../database';
import { Student } from '../types';

const AddStudentView: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    class: 'JSS 1 Alpha',
    gender: 'Male' as 'Male' | 'Female',
    age: 12,
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.address.trim()) {
      alert("Required fields are missing.");
      return;
    }

    const newStudent: Student = {
      id: Math.random().toString(36).substr(2, 9),
      admissionNumber: `NG/STU/2024/${Math.floor(Math.random() * 900) + 100}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      class: formData.class,
      gender: formData.gender,
      age: formData.age,
      address: formData.address,
      isAlumni: false,
      attendanceRate: 100
    };

    DB.saveStudent(newStudent);
    navigate('/students');
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="px-6 pt-10 pb-6 flex items-center gap-6 border-b border-gray-50 bg-white sticky top-0 z-20">
        <button 
          type="button"
          onClick={() => navigate('/students')} 
          className="text-blue-600 p-1 -ml-1 active:bg-blue-50 rounded-full transition-colors"
        >
          <ChevronLeft size={28} />
        </button>
        <span className="text-xl font-bold">Add New Student</span>
      </div>

      <form onSubmit={handleSubmit} className="px-6 mt-10 space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">First Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input 
                type="text" 
                required
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                placeholder="John"
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold"
              />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Last Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input 
                type="text" 
                required
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                placeholder="Doe"
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Class</label>
            <div className="relative">
              <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <select 
                value={formData.class}
                onChange={(e) => setFormData({...formData, class: e.target.value})}
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold appearance-none"
              >
                <option>JSS 1 Alpha</option>
                <option>JSS 1 Beta</option>
                <option>JSS 3 Alpha</option>
                <option>SS 3 Gamma</option>
              </select>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Age</label>
            <div className="relative">
              <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input 
                type="number" 
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})}
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gender</label>
          <div className="flex gap-4">
            <button 
              type="button"
              onClick={() => setFormData({...formData, gender: 'Male'})}
              className={`flex-1 h-14 rounded-2xl font-black transition-all ${formData.gender === 'Male' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-gray-50 text-gray-400'}`}
            >
              Male
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, gender: 'Female'})}
              className={`flex-1 h-14 rounded-2xl font-black transition-all ${formData.gender === 'Female' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-gray-50 text-gray-400'}`}
            >
              Female
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Address</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-4 text-gray-300" size={20} />
            <textarea 
              required
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              placeholder="Enter full home address"
              className="w-full h-32 pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-100 outline-none font-bold resize-none"
            />
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white p-6 border-t border-gray-100 z-50">
          <button 
            type="submit"
            className="w-full h-16 bg-blue-600 rounded-2xl text-white font-black text-xl flex items-center justify-center gap-3 shadow-xl shadow-blue-100 active:scale-95 transition-transform"
          >
            Register Student <Save size={24} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStudentView;
