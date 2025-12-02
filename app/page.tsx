'use client';
import React, { useState, useEffect, ReactNode } from 'react';
import { X, Minus, Square, Github, Mail, FileText, Folder, User, Code, Layout, PenTool, Sheet, FileSpreadsheet, Cpu, Play, Plus, Trash2, AlertCircle, Instagram, Facebook, Pin } from 'lucide-react';

interface IconProps { label: string; icon: ReactNode; onClick: () => void; isActive: boolean; color: string; textColor?: string; align?: 'left' | 'right'; }
interface ToolProps { icon: ReactNode; name: string; color: string; }
interface ResumeProps { year: string; title: string; company: string; desc: string; }
interface Process { id: string; arrivalTime: number; burstTime: number; }
interface SolvedProcess extends Process { completionTime: number; turnaroundTime: number; waitingTime: number; remainingTime: number; }
interface GanttBlock { processId: string | 'IDLE'; startTime: number; endTime: number; }

const App = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [isWindowOpen, setIsWindowOpen] = useState(true);

  useEffect(() => setIsMounted(true), []);
  const handleIconClick = (tab: string) => { setActiveTab(tab); setIsWindowOpen(true); };

  const socialLinks = [
    { icon: <Github size={20} />, href: "https://github.com/dagondonklexa", bg: "bg-gray-800", label: "GitHub" },
    { icon: <Instagram size={20} />, href: "https://www.instagram.com/klexarovelette/", bg: "bg-pink-600", label: "Instagram" },
    { icon: <Facebook size={20} />, href: "https://www.facebook.com/dagondonklexa", bg: "bg-blue-700", label: "Facebook" },
    { icon: <Pin size={20} />, href: "https://ph.pinterest.com/klexadagondon/_profile/", bg: "bg-red-600", label: "Pinterest" }
  ];

  if (!isMounted) return <div className="min-h-screen bg-[#f2f0e4]" />;
  const winClass = activeTab === 'cpu-sim' ? 'w-full max-w-5xl' : 'w-full max-w-2xl';

  return (
    <div className="h-[100dvh] bg-[#f2f0e4] text-[#4a4a4a] font-mono relative overflow-hidden selection:bg-[#7d8c63] selection:text-white flex flex-col">
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: `linear-gradient(#7d8c63 1px, transparent 1px), linear-gradient(90deg, #7d8c63 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className="relative z-10 flex-1 flex flex-col p-2 md:p-8 h-full">
        <div className="absolute top-4 md:top-8 left-0 right-0 text-center pointer-events-none hidden md:block">
          <h1 className="text-6xl md:text-[120px] font-thin text-[#6b7c52] opacity-20 tracking-widest font-serif leading-none">MY PORTFOLIO</h1>
        </div>
        <div className="flex-1 flex flex-col md:flex-row justify-between relative overflow-hidden">
          <div className="flex flex-row md:flex-col gap-4 md:gap-12 items-center md:items-start justify-center md:justify-start z-20 py-2 md:py-0 shrink-0">
            <DesktopIcon label="profile" icon={<User size={24} className="md:w-8 md:h-8 text-[#f2f0e4]" />} isActive={activeTab === 'profile'} onClick={() => handleIconClick('profile')} color="bg-[#4a5d3f]" />
            <DesktopIcon label="works" icon={<Folder size={24} className="md:w-8 md:h-8 text-[#f2f0e4]" />} isActive={activeTab === 'works'} onClick={() => handleIconClick('works')} color="bg-[#e8d585]" textColor="text-gray-800" />
            <DesktopIcon label="CPU Sim" icon={<Cpu size={24} className="md:w-8 md:h-8 text-[#f2f0e4]" />} isActive={activeTab === 'cpu-sim'} onClick={() => handleIconClick('cpu-sim')} color="bg-[#d97757]" textColor="text-white" />
          </div>
          <div className="flex-1 flex items-center justify-center p-2 md:p-4 z-30 min-h-0">
            {isWindowOpen && (
              <div className={`${winClass} flex flex-col bg-[#fdfbf7] rounded-lg border-2 border-[#4a5d3f] shadow-[4px_4px_0px_0px_rgba(74,93,63,0.2)] md:shadow-[8px_8px_0px_0px_rgba(74,93,63,0.2)] overflow-hidden animate-in zoom-in-95 duration-200 transition-all max-h-full`}>
                <div className="bg-[#556b2f] p-2 flex items-center justify-between border-b-2 border-[#4a5d3f] shrink-0">
                  <div className="flex items-center gap-2 px-2 overflow-hidden"><span className="text-[#f2f0e4] text-xs md:text-sm font-bold tracking-wider truncate">C:\Klexa\{activeTab.toUpperCase()}</span></div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setIsWindowOpen(false)} className="p-1 hover:bg-[#6b7c52] rounded text-[#f2f0e4]"><Minus size={14} /></button>
                    <button className="p-1 hover:bg-[#6b7c52] rounded text-[#f2f0e4]"><Square size={12} /></button>
                    <button onClick={() => setIsWindowOpen(false)} className="p-1 hover:bg-red-500 rounded text-[#f2f0e4] bg-[#ff6b6b]"><X size={14} /></button>
                  </div>
                </div>
                <div className="flex-1 p-4 md:p-10 overflow-y-auto overflow-x-hidden custom-scrollbar">
                  {activeTab === 'profile' && <ProfileContent />}
                  {activeTab === 'works' && <WorksContent />}
                  {activeTab === 'contact' && <ContactContent />}
                  {activeTab === 'resume' && <ResumeContent />}
                  {activeTab === 'cpu-sim' && <FCFSSimulator />}
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-row md:flex-col gap-4 md:gap-12 items-center md:items-end justify-center md:justify-start z-20 py-2 md:py-0 mt-2 md:mt-0 shrink-0">
            <DesktopIcon label="contact" icon={<Mail size={24} className="md:w-8 md:h-8 text-gray-800" />} isActive={activeTab === 'contact'} onClick={() => handleIconClick('contact')} color="bg-[#e8d585]" textColor="text-gray-800" align="right" />
            <DesktopIcon label="resume" icon={<FileText size={24} className="md:w-8 md:h-8 text-gray-800" />} isActive={activeTab === 'resume'} onClick={() => handleIconClick('resume')} color="bg-[#e8d585]" textColor="text-gray-800" align="right" />
          </div>
        </div>
        <div className="mt-2 md:mt-8 flex justify-center pb-2 md:pb-4 z-40 shrink-0">
          <div className="bg-[#556b2f]/90 backdrop-blur-sm p-2 md:p-3 rounded-xl shadow-lg border-2 border-[#4a5d3f] flex gap-3 md:gap-4 scale-90 md:scale-100 origin-bottom">
            {socialLinks.map((l, i) => (<a key={i} href={l.href} className={`${l.bg} p-2 md:p-3 rounded-lg text-white hover:scale-110 transition-transform duration-200 border-2 border-black/10`} title={l.label}>{l.icon}</a>))}
          </div>
        </div>
      </div>
      <style>{`.custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; } .custom-scrollbar::-webkit-scrollbar-track { background: #f2f0e4; } .custom-scrollbar::-webkit-scrollbar-thumb { background: #e8d585; border-radius: 4px; } .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d97757; }`}</style>
    </div>
  );
};

const DesktopIcon: React.FC<IconProps> = ({ label, icon, onClick, isActive, color, textColor = "text-white" }) => (
  <button onClick={onClick} className={`group flex flex-col items-center gap-1 md:gap-2 w-16 md:w-20 transition-all duration-200 ${isActive ? 'scale-110' : 'hover:scale-105'}`}>
    <div className={`w-12 h-12 md:w-16 md:h-16 ${color} rounded-lg border-2 border-black/20 shadow-md flex items-center justify-center relative overflow-hidden`}>
      <div className="absolute top-0 left-0 w-6 md:w-8 h-2 bg-black/10 rounded-br-lg"></div>{icon}
    </div>
    <span className={`px-1.5 py-0.5 bg-[#f2f0e4] border border-[#4a5d3f] rounded-[4px] text-[10px] md:text-xs font-bold text-[#4a5d3f] shadow-sm uppercase tracking-wide truncate max-w-full`}>{label}</span>
  </button>
);

const ProfileContent = () => (
  <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 h-full">
    <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#e8d585] overflow-hidden shadow-xl shrink-0">
      <img src="https://scontent.fceb3-1.fna.fbcdn.net/v/t1.15752-9/589332326_1145074484318447_6216713526526506325_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeEqwVaW83QGHaG3HOCfHTB_B888j0AGGDAHzzyPQAYYMGWI2bHKpF0O1U3Vj9kmFTI6GTySUIqkVBFGhk8-_o6d&_nc_ohc=Q8PFTdV3DucQ7kNvwFLS1Pt&_nc_oc=Adm0CiLTzgadplW9XDgN5TpFQep-L596p8fb07FTmSOvpIGv8oSspcv_q1oz7b2jHiA&_nc_zt=23&_nc_ht=scontent.fceb3-1.fna&oh=03_Q7cD3wFsvAdDIkrh9I0ntx9tFKw6T1MGn7e2HyQU7UnK5dcwXg&oe=6952328A" alt="Profile" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
    </div>
    <div className="flex-1 text-center md:text-left space-y-3 md:space-y-4">
      <div className="inline-block px-3 py-1 bg-[#e8d585] text-[#556b2f] font-bold text-xs rounded-full mb-1 md:mb-2">HI! I'M</div>
      <h2 className="text-3xl md:text-5xl font-bold text-[#d97757] font-serif leading-tight">Klexa Rovelette <br />Gaviola</h2>
      <p className="text-[#556b2f] font-bold tracking-widest text-xs md:text-sm uppercase border-b-2 border-[#e8d585] inline-block pb-1">I'm a Designer & Artist</p>
      <p className="text-gray-600 italic text-xs md:text-sm mt-4 font-serif">"Design is a method of action. Art is a method of expression."</p>
    </div>
  </div>
);

const WorksContent = () => (
  <div className="h-full flex flex-col">
    <div className="bg-[#e8d585] h-3 md:h-4 w-16 md:w-24 mb-4 md:mb-6 rounded-full mx-auto md:mx-0"></div>
    <h3 className="text-xl md:text-2xl font-bold text-[#556b2f] mb-6 md:mb-8 text-center uppercase tracking-widest">Tools & Tech</h3>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
      <ToolItem icon={<Github size={28} className="md:w-8 md:h-8" />} name="GitHub" color="text-gray-800" />
      <ToolItem icon={<Code size={28} className="md:w-8 md:h-8" />} name="VS Code" color="text-blue-600" />
      <ToolItem icon={<PenTool size={28} className="md:w-8 md:h-8" />} name="Figma" color="text-purple-500" />
      <ToolItem icon={<Layout size={28} className="md:w-8 md:h-8" />} name="Canva" color="text-cyan-500" />
      <ToolItem icon={<FileText size={28} className="md:w-8 md:h-8" />} name="Google Docs" color="text-blue-500" />
      <ToolItem icon={<Sheet size={28} className="md:w-8 md:h-8" />} name="Sheets" color="text-green-600" />
      <ToolItem icon={<FileText size={28} className="md:w-8 md:h-8" />} name="MS Word" color="text-blue-700" />
      <ToolItem icon={<FileSpreadsheet size={28} className="md:w-8 md:h-8" />} name="MS Excel" color="text-green-700" />
    </div>
  </div>
);

const ToolItem: React.FC<ToolProps> = ({ icon, name, color }) => (
  <div className="flex flex-col items-center gap-2 md:gap-3 group p-3 md:p-4 rounded-xl hover:bg-[#f2f0e4] transition-colors cursor-default">
    <div className={`${color} group-hover:scale-110 transition-transform duration-200`}>{icon}</div>
    <span className="text-[10px] md:text-xs font-bold text-gray-600 uppercase tracking-wide text-center">{name}</span>
  </div>
);

const ContactContent = () => (
  <div className="flex flex-col h-full justify-center items-center text-center space-y-4 md:space-y-6">
    <div className="bg-[#e8d585] p-3 md:p-4 rounded-full text-[#556b2f] mb-2"><Mail size={32} className="md:w-12 md:h-12" /></div>
    <h3 className="text-2xl md:text-3xl font-bold text-[#556b2f] font-serif">Get In Touch</h3>
    <p className="text-gray-600 max-w-sm text-sm md:text-base px-2">Currently accepting new projects and full-time inquiries.</p>
    <a href="mailto:dagondonklexa@gmail.com" className="px-6 py-2 md:px-8 md:py-3 bg-[#556b2f] text-[#f2f0e4] font-bold rounded hover:bg-[#4a5d3f] transition-colors flex items-center gap-2 text-sm md:text-base break-all"><Mail size={16} /> dagondonklexa@gmail.com</a>
  </div>
);

const ResumeContent = () => (
  <div className="space-y-4 md:space-y-6">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-[#e8d585] pb-4 gap-2">
      <div><h3 className="text-xl md:text-2xl font-bold text-[#556b2f]">Klexa Rovelette Gaviola</h3><p className="text-gray-500 text-xs md:text-sm">Product Designer</p></div>
      <button className="text-xs bg-[#e8d585] px-3 py-1 rounded font-bold text-[#556b2f] hover:brightness-95 self-start sm:self-auto">Download PDF</button>
    </div>
    <div className="space-y-4">
      <ResumeItem year="2023 - Present" title="BS in Information Technology" company="CORDOVA PUBLIC COLLEGE" desc="Software dev and systems design." />
      <ResumeItem year="2017 - 2023" title="Secondary Education" company="Cordova National High School" desc="Completed Senior High School." />
      <ResumeItem year="2010 - 2017" title="Primary Education" company="Cordova Central Elementary School" desc="" />
    </div>
  </div>
);

const ResumeItem: React.FC<ResumeProps> = ({ year, title, company, desc }) => (
  <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 group">
    <div className="w-full sm:w-24 shrink-0 text-xs font-bold text-[#d97757] pt-1">{year}</div>
    <div><h4 className="font-bold text-gray-800 text-sm md:text-base group-hover:text-[#556b2f] transition-colors">{title}</h4><p className="text-xs text-gray-500 font-bold mb-1">{company}</p><p className="text-xs md:text-sm text-gray-600">{desc}</p></div>
  </div>
);

const FCFSSimulator = () => {
  const [processes, setProcesses] = useState<Process[]>([{ id: 'P1', arrivalTime: 0, burstTime: 5 }, { id: 'P2', arrivalTime: 1, burstTime: 3 }, { id: 'P3', arrivalTime: 2, burstTime: 8 }, { id: 'P4', arrivalTime: 4, burstTime: 6 }]);
  const [solved, setSolved] = useState<SolvedProcess[]>([]);
  const [chart, setChart] = useState<GanttBlock[]>([]);
  const [avgs, setAvgs] = useState({ wt: 0, tat: 0 });

  const solve = () => {
    if (!processes.length) return;
    const sorted = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
    let curTime = 0, tl: GanttBlock[] = [], res: SolvedProcess[] = [];
    sorted.forEach(p => {
      if (curTime < p.arrivalTime) { tl.push({ processId: 'IDLE', startTime: curTime, endTime: p.arrivalTime }); curTime = p.arrivalTime; }
      const start = curTime, end = start + p.burstTime;
      tl.push({ processId: p.id, startTime: start, endTime: end });
      res.push({ ...p, completionTime: end, turnaroundTime: end - p.arrivalTime, waitingTime: (end - p.arrivalTime) - p.burstTime, remainingTime: 0 });
      curTime = end;
    });
    setSolved(res); setChart(tl);
    setAvgs({ wt: +(res.reduce((a, p) => a + p.waitingTime, 0) / res.length).toFixed(2), tat: +(res.reduce((a, p) => a + p.turnaroundTime, 0) / res.length).toFixed(2) });
  };

  const handleInp = (i: number, f: keyof Process, v: string) => {
    const val = parseInt(v); const safe = isNaN(val) ? 0 : Math.max(0, val);
    const newP = [...processes]; newP[i] = { ...newP[i], [f]: safe }; setProcesses(newP);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b-2 border-[#e8d585] pb-4">
        <div><h2 className="text-xl md:text-2xl font-bold text-[#556b2f] flex items-center gap-2"><Cpu size={24} />FCFS Simulator</h2><p className="text-gray-500 text-xs">First-Come, First-Served</p></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#f2f0e4] p-3 md:p-4 rounded-lg border border-[#e8d585]">
          <div className="flex justify-between mb-3"><span className="text-sm font-bold text-[#556b2f] uppercase">Queue</span><button onClick={() => setProcesses([...processes, { id: `P${processes.length + 1}`, arrivalTime: 0, burstTime: 1 }])} className="p-1.5 bg-[#556b2f] text-white rounded hover:bg-[#4a5d3f]"><Plus size={16} /></button></div>
          <div className="flex px-2 pb-1 text-[10px] font-bold text-gray-500 uppercase"><span className="w-6">ID</span><span className="flex-1 text-center">Arrival</span><span className="flex-1 text-center">Burst</span><span className="w-6"></span></div>
          <div className="space-y-2 max-h-48 md:max-h-60 overflow-y-auto mb-4 custom-scrollbar">
            {processes.map((p, i) => (
              <div key={i} className="flex items-center gap-2 bg-white p-2 rounded border border-gray-200">
                <span className="w-6 text-xs font-bold text-[#556b2f]">{p.id}</span>
                <input type="number" value={p.arrivalTime} onChange={e => handleInp(i, 'arrivalTime', e.target.value)} className="w-full text-xs p-1 border rounded text-center focus:border-[#556b2f] focus:outline-none" />
                <input type="number" value={p.burstTime} onChange={e => handleInp(i, 'burstTime', e.target.value)} className="w-full text-xs p-1 border rounded text-center focus:border-[#556b2f] focus:outline-none" />
                <button onClick={() => setProcesses(processes.filter((_, idx) => idx !== i))} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
          <button onClick={solve} className="w-full bg-[#d97757] text-white py-2 rounded font-bold text-sm hover:brightness-95 flex justify-center gap-2 shadow-sm active:scale-95 transition-transform"><Play size={14} /> Run Simulation</button>
        </div>
        <div className="lg:col-span-2 space-y-6">
          {chart.length > 0 ? (
            <div className="space-y-4">
              <div className="bg-white p-3 md:p-4 rounded-lg border border-[#e8d585] overflow-hidden">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Gantt Chart</h4>
                <div className="flex h-12 w-full overflow-x-auto custom-scrollbar pb-1">
                  {chart.map((b, i) => (
                    <div key={i} className="relative flex items-center justify-center border-r border-white/50 text-white text-[10px] font-bold shrink-0" style={{ width: `${Math.max(b.endTime - b.startTime, 1) * 30}px`, backgroundColor: b.processId === 'IDLE' ? '#e5e7eb' : ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'][parseInt(b.processId.replace(/\D/g, '')) % 5], color: b.processId === 'IDLE' ? '#9ca3af' : 'white', minWidth: '40px' }}>
                      {b.processId}<span className="absolute bottom-0 left-0 text-[8px] opacity-75 translate-y-full text-gray-500 mt-1">{b.startTime}</span>{i === chart.length - 1 && <span className="absolute bottom-0 right-0 text-[8px] opacity-75 translate-y-full text-gray-500 mt-1">{b.endTime}</span>}
                    </div>
                  ))}
                </div><div className="h-4"></div>
              </div>
              <div className="bg-white rounded-lg border border-[#e8d585] overflow-x-auto custom-scrollbar">
                <table className="w-full text-xs text-left min-w-[300px]"><thead className="bg-[#f2f0e4] text-[#556b2f]"><tr><th className="p-2">ID</th><th className="p-2">AT</th><th className="p-2">BT</th><th className="p-2">CT</th><th className="p-2">TAT</th><th className="p-2">WT</th></tr></thead><tbody>{solved.map(p => (<tr key={p.id} className="border-b border-gray-100"><td className="p-2 font-bold">{p.id}</td><td className="p-2 text-gray-500">{p.arrivalTime}</td><td className="p-2 text-gray-500">{p.burstTime}</td><td className="p-2 font-bold text-[#556b2f]">{p.completionTime}</td><td className="p-2 text-[#d97757]">{p.turnaroundTime}</td><td className="p-2 text-[#d97757]">{p.waitingTime}</td></tr>))}<tr className="bg-[#fdfbf7] font-bold text-[#556b2f]"><td colSpan={4} className="p-2 text-right">Average:</td><td className="p-2">{avgs.tat}</td><td className="p-2">{avgs.wt}</td></tr></tbody></table>
              </div>
            </div>
          ) : (<div className="h-full min-h-[200px] flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-[#e8d585] rounded-lg p-8 bg-white/50"><AlertCircle className="mb-2" /><p className="text-sm">Ready to Simulate</p></div>)}
        </div>
      </div>
    </div>
  );
};
export default App;