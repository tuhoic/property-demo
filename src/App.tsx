import { useState, useEffect } from 'react';
import Header from './components/Header';
import StatsSidebar from './components/StatsSidebar';
import TrajectoryMap from './components/TrajectoryMap';
import AIIntelligenceHub from './components/AIIntelligenceHub';
import AIModal from './components/AIModal';
import { 
  API_CONFIG, 
  MOCK_AI_RESPONSES, 
  EMPLOYEES, 
  MOCK_AI_ANALYSIS, 
  EMOTION_DATA 
} from './constants/mockData';

const App = () => {
  const [selectedWorkOrder, setSelectedWorkOrder] = useState(MOCK_AI_ANALYSIS[0]);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [currentEmployee, setCurrentEmployee] = useState(EMPLOYEES[0]); 
  const [filterSentiment, setFilterSentiment] = useState<string | null>(null);
  
  // AI 状态
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState("");
  const [showModal, setShowModal] = useState(false); 
  const [modalType, setModalType] = useState<'report' | 'speech' | 'task' | 'prediction' | 'notice' | 'legal' | 'detail' | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Gemini 模拟/真实 调用函数 ---
  const callGemini = async (prompt: string, systemInstruction: string, type: 'report' | 'speech' | 'task' | 'prediction' | 'notice' | 'legal') => {
    setIsAiLoading(true);
    setModalType(type);
    setAiResult(""); // Clear previous result
    setShowModal(true);

    // 1. 如果没有 Key，使用模拟数据 (演示模式)
    if (!API_CONFIG.apiKey) {
      console.log("No API Key detected. Using mock data for demo.");
      // 模拟网络延迟，增加真实感
      await new Promise(resolve => setTimeout(resolve, 2000));
      setAiResult(MOCK_AI_RESPONSES[type] || "暂无模拟数据");
      setIsAiLoading(false);
      return;
    }

    // 2. 真实 API 调用
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${API_CONFIG.modelName}:generateContent?key=${API_CONFIG.apiKey}`;
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: systemInstruction }] }
    };

    let delay = 1000;
    for (let i = 0; i < 5; i++) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        setAiResult(text);
        setIsAiLoading(false);
        return text;
      } catch (error) {
        if (i === 4) {
           setAiResult("AI 服务响应超时，请确认网络连接或 API Key 配额。");
           setIsAiLoading(false);
        }
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
      }
    }
  };

  const handleAction = (type: string, order: any) => {
    switch (type) {
      case 'report':
        callGemini(
          `当前数据汇总：健康分88.5，正面情感75%，负面10%。典型正例：水龙头修复及增值检查；典型反例：电梯异响处理时的言语推诿。`,
          `你是一位资深的物业运营总监。请撰写一份视觉美观、结构清晰的《数字化经营管理周报》。`,
          'report'
        );
        break;
      case 'speech':
        callGemini(
          `不规范话术：${order.content}`,
          "你是一位物业礼仪培训师。请指出这段话的不当之处，并给出一个体现“业主至上”精神的标准服务模板。",
          'speech'
        );
        break;
      case 'task':
        callGemini(
          `报修项目：${order.title}`,
          "你是一位高级维修技师。请针对此报修项，列出：1. 所需工具清点；2. 标准维修步骤（3-5步）；3. 关键安全风险提示。",
          'task'
        );
        break;
      case 'prediction':
        callGemini(
          `员工沟通内容：${order.content}`,
          "你是一位经验丰富的业主画像分析专家。请根据这段沟通内容预判业主的满意度评分（0-100）。",
          'prediction'
        );
        break;
      case 'notice':
        callGemini(
          `事件主题：${order.title}。背景：业主投诉有异响，需要停梯维修。`,
          "你是一位物业公关专家。请起草一份张贴在楼栋大堂的《温馨提示》，告知业主因维修需要暂停电梯。语气要诚恳、专业，包含致歉、维修时间（明天上午）、注意事项（走货梯）。",
          'notice'
        );
        break;
      case 'legal':
        callGemini(
          `投诉内容：${order.content} (电梯异响，员工推诿)。`,
          "你是一位物业行业法律顾问。请依据《民法典》分析此案例中的法律风险点（如安全保障义务、服务合同违约），并给出避坑建议。",
          'legal'
        );
        break;
      case 'detail':
        setModalType('detail');
        setAiResult("");
        setShowModal(true);
        break;
      case 'analyze':
        handleAction('task', order);
        break;
      case 'dispatch':
        setIsAiLoading(true);
        setTimeout(() => {
          setIsAiLoading(false);
          alert(`工单 #${order.id} 已成功派发给 ${order.employeeName}！`);
        }, 1500);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 font-sans overflow-hidden selection:bg-blue-500/30 relative">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0" style={{ 
          backgroundImage: `linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black, transparent 80%)',
          opacity: 0.2
        }}></div>
      </div>

      <div className="relative z-10 flex flex-col h-[calc(100vh-32px)]">
        <Header currentTime={currentTime} onGenerateReport={() => handleAction('report', null)} />

        <main className="grid grid-cols-12 gap-4 flex-1 min-h-0 mb-4">
          <StatsSidebar 
            emotionData={EMOTION_DATA} 
            onSentimentClick={setFilterSentiment}
            activeSentiment={filterSentiment}
          />
          
          <TrajectoryMap 
            employees={EMPLOYEES} 
            currentEmployee={currentEmployee} 
            onEmployeeSelect={setCurrentEmployee} 
          />

          <AIIntelligenceHub 
            workOrders={filterSentiment ? MOCK_AI_ANALYSIS.filter(o => o.sentiment === filterSentiment) : MOCK_AI_ANALYSIS} 
            selectedWorkOrder={selectedWorkOrder} 
            onSelectWorkOrder={setSelectedWorkOrder}
            onAction={handleAction}
          />
        </main>
      </div>

      <AIModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        isLoading={isAiLoading} 
        modalType={modalType} 
        aiResult={aiResult} 
        workOrder={selectedWorkOrder}
      />
    </div>
  );
};

export default App;
