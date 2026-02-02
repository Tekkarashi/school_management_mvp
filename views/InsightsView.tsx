
import React, { useState, useMemo } from 'react';
import { ChevronLeft, Share2, TrendingUp, ListChecks, Star, AlertTriangle, Cloud, Sparkles, Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { DB } from '../database';
import { GoogleGenAI, Type } from "@google/genai";

const InsightsView: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const student = DB.getStudent(id || '');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiRemarks, setAiRemarks] = useState<{
    teacherRemark: string;
    principalRemark: string;
    strengths: string[];
    weaknesses: string[];
  } | null>(null);

  if (!student) return <div className="p-10 text-center font-bold">Student not found</div>;

  const fullName = `${student.firstName} ${student.lastName}`;
  const academicStatus = student.isAlumni ? 'Alumni' : 'Active';

  // 1. Calculate REAL stats from Database
  const performanceData = useMemo(() => {
    const scores = DB.getScores(student.id);
    if (scores.length === 0) return { average: 0, count: 0 };
    const total = scores.reduce((acc, curr) => acc + curr.total, 0);
    return {
      average: parseFloat((total / scores.length).toFixed(1)),
      count: scores.length,
      subjects: scores.map(s => s.subject).join(', ')
    };
  }, [student.id]);

  // 2. Calculate REAL Rank from Database
  const rankInfo = useMemo(() => {
    const allInClass = DB.getStudents().filter(s => s.class === student.class);
    const averages = allInClass.map(s => {
      const sScores = DB.getScores(s.id);
      if (sScores.length === 0) return { id: s.id, avg: 0 };
      const total = sScores.reduce((acc, curr) => acc + curr.total, 0);
      return { id: s.id, avg: total / sScores.length };
    }).sort((a, b) => b.avg - a.avg);

    const studentRankIndex = averages.findIndex(a => a.id === student.id);
    
    const getOrdinal = (n: number) => {
      const s = ["th", "st", "nd", "rd"];
      const v = n % 100;
      return n + (s[(v - 20) % 10] || s[v] || s[0]);
    };

    return {
      position: studentRankIndex + 1,
      total: allInClass.length,
      label: `${getOrdinal(studentRankIndex + 1)} / ${allInClass.length}`
    };
  }, [student.class, student.id]);

  const generateAiInsights = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Context contains actual calculated data so AI can provide better qualitative insights
      const prompt = `You are a professional school administrator in Nigeria.
      Based on this REAL academic performance data, generate only qualitative remarks for the student's report card.
      Student: ${fullName}
      Term Average: ${performanceData.average}%
      Rank: ${rankInfo.label}
      Attendance: ${student.attendanceRate}%
      Subjects Taken: ${performanceData.subjects || "None recorded yet"}
      
      Generate:
      1. Personalized Teacher's Remark (Professional and encouraging)
      2. Principal's Remark (Broad overview and recommendation)
      3. A list of 3 specific academic strengths based on this profile.
      4. A list of 2 academic weaknesses or areas for improvement.
      
      Return ONLY the remarks and lists in JSON format. Do not include the average or rank in the output fields.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              teacherRemark: { type: Type.STRING },
              principalRemark: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["teacherRemark", "principalRemark", "strengths", "weaknesses"]
          }
        },
      });

      const data = JSON.parse(response.text || '{}');
      setAiRemarks(data);
    } catch (error) {
      console.error("Failed to generate AI remarks:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const strengths = aiRemarks?.strengths || ["Analytical Thinking", "Active Participation", "Subject Interest"];
  const weaknesses = aiRemarks?.weaknesses || ["Time Management", "Consistent Practice"];

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <div className="px-6 pt-8 pb-4 flex justify-between items-center bg-white sticky top-0 z-20 border-b border-gray-50 shadow-sm">
        <button 
          onClick={() => navigate(`/students/${id}`)} 
          className="text-blue-600 p-1 -ml-1 active:bg-blue-50 rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-black">Performance Insights</h1>
        <button className="text-blue-600 p-1">
          <Share2 size={20} />
        </button>
      </div>

      <div className="px-6 mt-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-lg">
            {student.firstName[0]}{student.lastName[0]}
          </div>
          <div>
            <h2 className="text-xl font-black">{fullName}</h2>
            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tight">ID: {student.admissionNumber} • {student.class}</p>
          </div>
        </div>
      </div>

      <div className="px-6 grid grid-cols-2 gap-3 mt-6">
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Term Average</p>
          <h3 className="text-2xl font-black">{performanceData.average}%</h3>
          <div className="mt-1 flex items-center gap-1 text-green-500">
            <TrendingUp size={12} />
            <span className="text-[10px] font-black">Real Data</span>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Current Rank</p>
          <h3 className="text-2xl font-black">{rankInfo.label}</h3>
          <div className="mt-1 text-gray-400 text-[10px] font-bold uppercase">• Dynamic</div>
        </div>
      </div>

      <div className="px-6 mt-6">
        <div className="bg-white border border-gray-100 rounded-3xl p-6 relative overflow-hidden shadow-sm">
           <div className="flex justify-between items-center mb-1">
             <h2 className="text-4xl font-black">{student.attendanceRate}%</h2>
             <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
                <ListChecks size={20} />
             </div>
           </div>
           <p className="text-xs font-bold text-gray-400">Term Attendance Record</p>
        </div>
      </div>

      <div className="px-6 mt-6 grid grid-cols-2 gap-3">
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 shadow-sm">
           <div className="flex items-center gap-1.5 mb-2">
             <Star size={16} className="text-green-500" fill="currentColor" />
             <h4 className="text-[10px] font-black text-green-700 uppercase tracking-tight">Strengths</h4>
           </div>
           <ul className="space-y-1">
             {strengths.slice(0, 3).map((s, i) => (
               <li key={i} className="text-[10px] font-bold text-green-600 flex items-center gap-1.5">• {s}</li>
             ))}
           </ul>
        </div>
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 shadow-sm">
           <div className="flex items-center gap-1.5 mb-2">
             <AlertTriangle size={16} className="text-orange-500" fill="currentColor" />
             <h4 className="text-[10px] font-black text-orange-700 uppercase tracking-tight">Weaknesses</h4>
           </div>
           <ul className="space-y-1">
             {weaknesses.slice(0, 3).map((w, i) => (
               <li key={i} className="text-[10px] font-bold text-orange-600 flex items-center gap-1.5">• {w}</li>
             ))}
           </ul>
        </div>
      </div>

      <div className="px-6 mt-8 space-y-6 pb-24">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-base font-black tracking-tight">Teacher's Remark</label>
            <button 
              onClick={generateAiInsights}
              disabled={isGenerating}
              className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg flex items-center gap-1.5 active:scale-90 transition-all disabled:opacity-50 border border-blue-100"
            >
              {isGenerating ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
              <span className="text-[10px] font-black uppercase">Auto Insight</span>
            </button>
          </div>
          <textarea 
            className="w-full h-24 bg-white border border-gray-100 rounded-2xl outline-none p-4 font-bold text-sm text-gray-800 shadow-sm focus:ring-2 focus:ring-blue-100 transition-all"
            placeholder="Review generated or manual remarks..."
            value={aiRemarks?.teacherRemark || ""}
            onChange={(e) => setAiRemarks(prev => prev ? {...prev, teacherRemark: e.target.value} : null)}
          />
        </div>
        <div className="space-y-3">
          <label className="text-base font-black tracking-tight">Principal's Remark</label>
          <textarea 
            className="w-full h-24 bg-white border border-gray-100 rounded-2xl outline-none p-4 font-bold text-sm text-gray-800 shadow-sm focus:ring-2 focus:ring-blue-100 transition-all"
            placeholder="Principal's summary..."
            value={aiRemarks?.principalRemark || ""}
            onChange={(e) => setAiRemarks(prev => prev ? {...prev, principalRemark: e.target.value} : null)}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white/80 backdrop-blur-md p-5 z-50 border-t border-gray-100">
        <button 
          onClick={() => navigate(`/students/${id}`)}
          className="w-full h-14 bg-blue-600 rounded-xl text-white font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-100 active:scale-95 transition-transform"
        >
           <Cloud size={20} /> Save Performance Data
        </button>
      </div>
    </div>
  );
};

export default InsightsView;
