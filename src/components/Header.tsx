import { ShieldCheck, Sparkles, Clock } from 'lucide-react';

interface HeaderProps {
  currentTime: string;
  onGenerateReport: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentTime, onGenerateReport }) => {
  return (
    <header className="flex justify-between items-center border-b border-slate-800/50 pb-4 mb-6 relative">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 rotate-3 hover:rotate-0 transition-transform duration-300">
          <ShieldCheck size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-white to-emerald-400 bg-clip-text text-transparent flex items-center gap-2 tracking-tight">
            智慧物业 · AI 数字化管理中心
          </h1>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-[0.1em]">实时服务洞察与 AI 决策引擎</p>
        </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button 
          onClick={onGenerateReport}
          className="relative group overflow-hidden bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all border border-slate-700 hover:border-indigo-500/50"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-blue-600/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <span className="relative flex items-center gap-2">
            <Sparkles size={16} className="text-indigo-400 group-hover:rotate-12 transition-transform" /> 
            生成经营管理报告
          </span>
        </button>
        <div className="bg-slate-900/50 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-800 flex items-center gap-3 text-slate-300 shadow-inner">
          <Clock size={16} className="text-blue-400" />
          <span className="font-mono font-bold tracking-wider">{currentTime}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
