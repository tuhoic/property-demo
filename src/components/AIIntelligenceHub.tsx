import { Zap, ExternalLink, BrainCircuit, ChevronDown, ChevronUp, ArrowRight, Activity, Filter } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';

interface WorkOrder {
  id: number;
  employeeName: string;
  type: string;
  title: string;
  content: string;
  sentiment: string;
  score: number;
  keywords: string[];
  audio: string;
  priority?: 'high' | 'medium' | 'low';
  time?: string;
}

interface AIIntelligenceHubProps {
  workOrders: WorkOrder[];
  selectedWorkOrder: WorkOrder | null;
  onSelectWorkOrder: (order: WorkOrder) => void;
  onAction: (type: string, order: WorkOrder) => void;
}

const AIIntelligenceHub: React.FC<AIIntelligenceHubProps> = ({ 
  workOrders, 
  selectedWorkOrder, 
  onSelectWorkOrder, 
  onAction 
}) => {
  const [expandedOrders, setExpandedOrders] = useState<number[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<string>('全部');

  const filteredWorkOrders = useMemo(() => {
    if (priorityFilter === '全部') return workOrders;
    const map: Record<string, string> = { '高': 'high', '中': 'medium', '低': 'low' };
    return workOrders.filter(order => order.priority === map[priorityFilter]);
  }, [workOrders, priorityFilter]);

  const toggleExpand = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedOrders(prev => 
      prev.includes(id) ? prev.filter(orderId => orderId !== id) : [...prev, id]
    );
  };

  return (
    <div className="col-span-12 lg:col-span-3 flex flex-col h-full min-h-0">
      <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-800 flex-1 flex flex-col overflow-hidden shadow-2xl hover:border-blue-500/30 transition-all duration-500 min-h-0 relative">
        {/* Header - Fixed Scope */}
        <div className="shrink-0 p-4 border-b border-slate-800/50 bg-slate-900/40 backdrop-blur-md z-20">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-slate-200 text-[11px] font-black uppercase tracking-[0.1em] flex items-center gap-2">
              <div className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </div>
              AI 语义倾听
            </h3>
            
            <div className="relative group/filter">
              <div className="flex items-center gap-2 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-800 shadow-inner text-[10px] font-black text-slate-300 cursor-pointer hover:border-slate-600 hover:bg-slate-900 transition-all">
                <Filter size={12} className="text-blue-400" />
                <span className="min-w-[24px] text-center">{priorityFilter}</span>
                <ChevronDown size={12} className="group-hover/filter:rotate-180 transition-transform text-slate-500" />
              </div>
              <div className="absolute top-full right-0 mt-2 w-28 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover/filter:opacity-100 group-hover/filter:translate-y-0 group-hover/filter:pointer-events-auto transition-all z-50 p-1.5 border-blue-500/20">
                {['全部', '高', '中', '低'].map(p => (
                  <div 
                    key={p}
                    onClick={() => setPriorityFilter(p)}
                    className={cn(
                      "px-3 py-2 text-[10px] font-black rounded-lg cursor-pointer transition-all mb-0.5 last:mb-0",
                      priorityFilter === p 
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" 
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    )}
                  >
                    {p === '全部' ? '全部优先级' : `${p}级优先级`}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Activity size={10} className="text-emerald-500 animate-pulse" />
              <p className="text-[10px] text-slate-500 font-bold">音频/文本实时流处理中</p>
            </div>
            <div className="px-2 py-0.5 bg-blue-500/10 rounded-md border border-blue-500/20">
              <span className="text-[9px] text-blue-400 font-black uppercase tracking-widest">Live</span>
            </div>
          </div>
        </div>
        
        {/* Content Area - Scrollable */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4 no-scrollbar">
            <AnimatePresence mode="popLayout">
              {filteredWorkOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onSelectWorkOrder(order)}
                  className={cn(
                    "p-4 rounded-[1.5rem] border transition-all cursor-pointer group relative overflow-hidden",
                    selectedWorkOrder?.id === order.id 
                      ? "bg-blue-600/10 border-blue-500/50 shadow-2xl shadow-blue-900/20" 
                      : "bg-slate-900/40 border-slate-800/50 hover:bg-slate-800/40 hover:border-slate-700"
                  )}
                >
                  <div className="absolute top-0 right-0 p-3">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full animate-pulse shadow-[0_0_8px_currentColor]",
                      order.priority === 'high' ? "text-rose-500" : order.priority === 'medium' ? "text-amber-500" : "text-emerald-500"
                    )} style={{backgroundColor: 'currentColor'}}></div>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center border",
                      order.priority === 'high' ? "bg-rose-500/10 border-rose-500/20 text-rose-400" : 
                      order.priority === 'medium' ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : 
                      "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    )}>
                      <Zap size={14} />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-black text-white uppercase tracking-tight">{order.title}</h4>
                      <p className="text-[9px] text-slate-500 font-bold">{order.time || order.employeeName}</p>
                    </div>
                  </div>

                  <div className="relative">
                    <p className={cn(
                      "text-[11px] text-slate-300 leading-relaxed font-medium group-hover:text-white transition-all duration-300",
                      expandedOrders.includes(order.id) ? "" : "line-clamp-2"
                    )}>
                      {order.content}
                    </p>
                    {order.content.length > 50 && (
                      <button 
                        onClick={(e) => toggleExpand(order.id, e)}
                        className="mt-2 flex items-center gap-1 text-[9px] font-black text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-tighter"
                      >
                        {expandedOrders.includes(order.id) ? (
                          <>收起内容 <ChevronUp size={12} /></>
                        ) : (
                          <>展开全文 <ChevronDown size={12} /></>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity">
                    <div className="flex -space-x-1.5">
                      {['AI', 'SYS', 'LOG'].map((tag, i) => (
                        <div key={tag} className="w-4 h-4 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[6px] font-black text-slate-400" style={{zIndex: 3-i}}>{tag}</div>
                      ))}
                    </div>
                    <div 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAction('detail', order);
                      }}
                      className="text-[9px] font-black text-blue-400 uppercase tracking-tighter hover:text-blue-300 transition-colors flex items-center gap-1"
                    >
                      查看详情 <ArrowRight size={10} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {selectedWorkOrder && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 border-t border-slate-800/50 bg-slate-900/60 backdrop-blur-3xl rounded-b-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                  <BrainCircuit size={20} className="text-blue-400" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-tight">AI 智能决策</h4>
                  <p className="text-[9px] text-slate-500 font-bold flex items-center gap-1">
                    <Activity size={10} className="text-emerald-500" /> 置信度: 98.4%
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button 
                  onClick={() => onAction('analyze', selectedWorkOrder)}
                  className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-xl text-[10px] font-black transition-all border border-slate-700 group active:scale-95"
                >
                  <Zap size={12} className="text-blue-400 group-hover:scale-125 transition-transform" /> 智能研判
                </button>
                <button 
                  onClick={() => onAction('dispatch', selectedWorkOrder)}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl text-[10px] font-black transition-all shadow-lg shadow-blue-900/20 group active:scale-95"
                >
                  <ExternalLink size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /> 快速派单
                </button>
              </div>
            </motion.div>
          )}
      </div>
    </div>
  );
};

export default AIIntelligenceHub;
