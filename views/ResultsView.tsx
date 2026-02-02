
import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ClipboardList, GraduationCap, Book, Calendar, Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DB } from '../database';
import { ExamScore } from '../types';

const ResultsView: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  const allStudents = useMemo(() => DB.getStudents().filter(s => s.class === 'JSS 1 Alpha'), []);
  const [step, setStep] = useState<'select' | 'entry'>('select');
  const [selection, setSelection] = useState({
    class: 'JSS 1 Alpha',
    subject: 'Mathematics',
    term: '1st Term'
  });

  const [scores, setScores] = useState<Record<string, { test: string, exam: string }>>({});

  const filteredStudents = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return allStudents;
    return allStudents.filter(s => s.firstName.toLowerCase().includes(term) || s.lastName.toLowerCase().includes(term));
  }, [searchTerm, allStudents]);

  const handleScoreChange = (id: string, type: 'test' | 'exam', val: string) => {
    setScores(prev => ({
      ...prev,
      [id]: { ...prev[id] || { test: '0', exam: '0' }, [type]: val }
    }));
  };

  const getGrade = (total: number) => {
    if (total >= 70) return { label: 'A', color: 'text-green-600 bg-green-50 border-green-100' };
    if (total >= 60) return { label: 'B', color: 'text-blue-600 bg-blue-50 border-blue-100' };
    if (total >= 50) return { label: 'C', color: 'text-orange-600 bg-orange-50 border-orange-100' };
    if (total >= 40) return { label: 'D', color: 'text-red-600 bg-red-50 border-red-100' };
    return { label: 'F', color: 'text-red-800 bg-red-100 border-red-200' };
  };

  const handleSave = () => {
    // Validate all scores before saving
    const entries = Object.entries(scores) as [string, { test: string, exam: string }][];
    const hasError = entries.some(([_, data]) => (parseInt(data.test) || 0) > 40 || (parseInt(data.exam) || 0) > 60);
    
    if (hasError) {
      alert("Some scores exceed the maximum allowed limits (40 for Test, 60 for Exam). Please correct them.");
      return;
    }

    const records: ExamScore[] = entries.map(([studentId, data]) => {
      const test = parseInt(data.test) || 0;
      const exam = parseInt(data.exam) || 0;
      const total = test + exam;
      return {
        id: Math.random().toString(36).substr(2, 9),
        studentId,
        subject: selection.subject,
        term: selection.term,
        testScore: test,
        examScore: exam,
        total,
        grade: getGrade(total).label,
        approved: false // Default to false for teacher entries
      };
    });

    DB.saveScores(records);
    alert(`${records.length} results submitted for approval.`);
    navigate('/');
  };

  if (step === 'select') {
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="px-6 pt-6 pb-4 flex items-center gap-4">
          <button onClick={() => navigate('/')} className="text-blue-600 p-1 -ml-1"><ChevronLeft size={28} /></button>
          <h1 className="text-xl font-black text-gray-900">Grading System</h1>
        </div>
        <div className="px-6 mt-6">
          <div className="bg-blue-600 rounded-[32px] p-7 text-white mb-10 shadow-xl shadow-blue-50">
            <ClipboardList size={32} className="mb-4 opacity-80" />
            <h2 className="text-2xl font-black">Academic Portal</h2>
            <p className="text-white/70 text-sm font-bold mt-2">Set context to start scoring.</p>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Class</label>
              <div className="relative">
                <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select 
                  className="w-full h-14 pl-12 pr-4 bg-gray-50 rounded-2xl border-none outline-none font-bold text-base appearance-none"
                  value={selection.class}
                  onChange={(e) => setSelection({...selection, class: e.target.value})}
                >
                  <option>JSS 1 Alpha</option>
                  <option>JSS 1 Beta</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Subject</label>
              <div className="relative">
                <Book className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select 
                  className="w-full h-14 pl-12 pr-4 bg-gray-50 rounded-2xl border-none outline-none font-bold text-base appearance-none"
                  value={selection.subject}
                  onChange={(e) => setSelection({...selection, subject: e.target.value})}
                >
                  <option>Mathematics</option>
                  <option>English Lang</option>
                </select>
              </div>
            </div>
          </div>
          <button onClick={() => setStep('entry')} className="w-full h-16 bg-blue-600 rounded-[20px] text-white font-black text-xl mt-12 flex items-center justify-center gap-3">
            Enter Scores <ChevronRight size={24} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <div className="px-6 pt-6 pb-4 flex justify-between items-center bg-white border-b border-gray-50 sticky top-0 z-20">
        <button onClick={() => setStep('select')} className="text-blue-600 p-1 -ml-1"><ChevronLeft size={28} /></button>
        <div className="text-center">
            <h1 className="text-base font-black text-gray-900 leading-tight">{selection.subject}</h1>
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{selection.class}</p>
        </div>
        <div className="w-10"></div>
      </div>

      <div className="px-6 mt-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Filter list..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-100 outline-none font-bold text-sm"
          />
        </div>
      </div>

      <div className="px-6 mt-8 space-y-6 pb-20">
        {filteredStudents.map((student) => {
          const studentScores = scores[student.id] || { test: '', exam: '' };
          const testVal = parseInt(studentScores.test) || 0;
          const examVal = parseInt(studentScores.exam) || 0;
          const total = testVal + examVal;
          const grade = getGrade(total);
          
          const testError = testVal > 40;
          const examError = examVal > 60;

          return (
            <div key={student.id} className="bg-white p-5 rounded-[28px] border border-gray-100 shadow-sm relative overflow-hidden transition-all duration-300">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-lg uppercase">
                  {student.firstName[0]}{student.lastName[0]}
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-base text-gray-900 leading-tight">{student.firstName} {student.lastName}</h4>
                  <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mt-0.5">ID: {student.admissionNumber}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className={`px-4 py-1.5 rounded-xl font-black text-base border transition-colors ${grade.color}`}>
                    {grade.label}
                  </div>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-tight">Total: <span className="text-gray-900">{total}/100</span></span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 items-end">
                <div className="space-y-1.5 text-center">
                  <div className="flex justify-between items-center px-1">
                    <p className={`text-[9px] font-black uppercase tracking-widest ${testError ? 'text-red-500' : 'text-gray-400'}`}>Test (40)</p>
                    {testError && <span className="text-[8px] font-black text-red-500 animate-pulse">EXCEEDS 40</span>}
                  </div>
                  <input 
                    type="number" 
                    value={studentScores.test}
                    onChange={(e) => handleScoreChange(student.id, 'test', e.target.value)}
                    className={`w-full h-14 bg-gray-50 border-none rounded-2xl outline-none font-black text-2xl text-center focus:bg-white focus:ring-4 transition-all ${testError ? 'ring-2 ring-red-100 bg-red-50 text-red-600' : 'focus:ring-blue-50'}`}
                  />
                </div>
                <div className="space-y-1.5 text-center">
                  <div className="flex justify-between items-center px-1">
                    <p className={`text-[9px] font-black uppercase tracking-widest ${examError ? 'text-red-500' : 'text-gray-400'}`}>Exam (60)</p>
                    {examError && <span className="text-[8px] font-black text-red-500 animate-pulse">EXCEEDS 60</span>}
                  </div>
                  <input 
                    type="number" 
                    value={studentScores.exam}
                    onChange={(e) => handleScoreChange(student.id, 'exam', e.target.value)}
                    className={`w-full h-14 bg-gray-50 border-none rounded-2xl outline-none font-black text-2xl text-center focus:bg-white focus:ring-4 transition-all ${examError ? 'ring-2 ring-red-100 bg-red-50 text-red-600' : 'focus:ring-blue-50'}`}
                  />
                </div>
              </div>
              
              {(testError || examError) && (
                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-red-500 bg-red-50/50 p-2 rounded-xl">
                  <AlertCircle size={12} />
                  <span>Please ensure scores do not exceed assigned weight.</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white/95 backdrop-blur-md p-6 border-t border-gray-100 z-50">
        <button 
          onClick={handleSave}
          className="w-full h-16 bg-blue-600 rounded-2xl text-white font-black text-xl flex items-center justify-center gap-3 shadow-lg shadow-blue-100 active:scale-95 transition-transform"
        >
           Submit Scores <CheckCircle2 size={24} />
        </button>
      </div>
    </div>
  );
};

export default ResultsView;
