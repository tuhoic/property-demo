import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line, Legend
} from 'recharts';
import { 
  ShieldCheck, 
  MapPin, 
  Mic, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  User, 
  Clock,
  Activity,
  Sparkles,
  FileText,
  RefreshCw,
  MessageSquare,
  Wrench,
  HeartPulse,
  Users,
  Printer,
  Share2,
  Download,
  X,
  Bot,
  Terminal,
  Cpu,
  Fingerprint,
  Megaphone,
  Scale
} from 'lucide-react';

// --- Gemini API 配置 ---
const apiKey = ""; // 为空时自动使用下方的 Mock 数据进行演示
const MODEL_NAME = "gemini-2.5-flash-preview-09-2025";

// --- 预置的高质量 AI 模拟响应数据 (用于无 Key 演示) ---
const MOCK_AI_RESPONSES = {
  report: `
📊 **核心指标看板**
- **健康度**: 88.5 (✅ 环比上升 12.4%) - 处于“优秀”区间。
- **情感分布**: 正面 75% | 中性 15% | 负面 10%。尽管整体向好，但 10% 的负面情绪需引起重视。

🚨 **风险雷达**
- **投诉热点**: 3栋电梯区域。
- **典型问题**: 员工在处理设施老化投诉时，出现“推诿”、“抱怨”心态（如案例 ID:2）。
- **管理漏洞**: 一线员工缺乏应对“无法立即修复”场景的标准话术支持。

🌟 **红榜案例**
- **金牌管家**: 李华 (P-8821)
- **上榜理由**: 在处理水龙头报修时，不仅完成了维修，还主动检查了角阀。这种“增值动作”极大提升了业主信任感。

💡 **下周管理决策**
1. **专项培训**: 针对工程部开展《情绪压力管理与沟通》工坊，重点演练“电梯故障”场景下的安抚话术。
2. **流程优化**: 建立“老旧设施报修白名单”，允许一线员工直接调用维修基金审批通道，减少解释成本。
3. **激励机制**: 将李华的“主动检查”行为纳入 SOP，作为下季度绩效考核加分项。
  `,
  speech: `
### ❌ 关键问题识别
1. **责任边界不清**：“我也没办法”、“只是个传话的” —— 这种表达直接切断了与业主的信任连接。
2. **传递负面情绪**：“师傅都忙”、“电梯老掉牙” —— 向业主暴露内部管理困境，不仅没获得同情，反而增加了业主的焦虑。

---

### ✅ 推荐话术 (S.O.P 标准版)
> **场景目标**：安抚情绪 + 给出确定性方案 + 建立负责任形象

“**王先生，非常抱歉给您带来不便！** (先共情)

这部电梯的异响问题我们工程部已经立项监控了。虽然现在几位资深师傅正在处理紧急抢修，但我已经把您的报修单标记为**‘红灯加急’**。 (展示重视程度)

预计**明天上午 10 点前**会有专人上门排查。在此期间，如果噪音影响到您休息，请直接联系我，我来协调临时方案。感谢您的理解和支持！” (给出确定性承诺)
  `,
  task: `
### 🔧 任务工单：3栋2单元电梯异响排查

#### 1. 🧰 工具准备清单
* [ ] 听诊棒 / 工业噪音检测仪
* [ ] 润滑脂 (指定型号：3号锂基脂)
* [ ] 棘轮扳手套装 (重点规格：14mm, 17mm)
* [ ] **PPE 防护**：安全帽、反光背心、绝缘鞋

#### 2. 🛠️ 标准作业程序 (SOP)
1.  **现场封锁**：在基站和轿厢内设置黄色“正在维修”警示牌，将电梯切换至**检修模式**。
2.  **轿顶巡查**：重点检查**导靴衬垫**是否严重磨损、油杯是否缺油。
3.  **井道听诊**：低速上下运行电梯，定位异响声源（重点关注：对重轮、导轨接头、补偿链）。
4.  **精准处置**：对异响部位进行润滑，或紧固松动的导轨压板螺栓。
5.  **验收复核**：空载及满载运行各 3 次，确认异响消除 (<55dB) 后恢复正常模式。

#### 3. ⚠️ 红色安全警示
* **高坠风险**：在轿顶作业时，**必须**正确佩戴并挂扣安全带。
* **挤压风险**：严禁在电梯运行时将身体任何部位探出护栏外。
  `,
  prediction: `
### 🔮 业主满意度画像

<div class="flex items-center gap-4 mb-4">
  <div class="bg-red-500/10 text-red-400 px-4 py-2 rounded border border-red-500/50 font-mono text-xs uppercase tracking-wider">
     <span class="mr-2">★</span> 预计评分：35分 (极度不满)
  </div>
  <div class="bg-orange-500/10 text-orange-400 px-4 py-2 rounded border border-orange-500/50 font-mono text-xs uppercase tracking-wider">
     <span class="mr-2">⚠</span> 流失风险：高
  </div>
</div>

#### 💭 业主内心独白模拟
“交了这么多物业费，电梯响了几天没人管。问这个管家，一问三不知还推卸责任，说什么‘电梯老掉牙’，难道要等到出事故才修吗？这种服务态度太差了，明天我就去业主群里曝光，年底如果不换物业我就拒缴物业费！”

---

#### 🚑 紧急挽回方案 (危机公关)
**建议动作**：项目经理级回访 (1小时内)

**话术参考**：
“王先生，我是物业项目经理[您的名字]。刚才复盘工单时，我发现我们的员工在沟通中态度不专业，惹您生气了，我代表物业中心向您**诚挚道歉**！

关于电梯异响，我刚已经签发了**总经理加急令**，明天一早厂家原厂工程师就会到场。为了表达歉意，我们将为您提供一次**免费的入户空调清洗服务**，您看这周六方便吗？”
  `,
  notice: `
### 📢 关于3栋2单元电梯临时检修的温馨提示

**尊敬的3栋2单元业主/住户：**

您好！

首先，针对近期3栋2单元客梯运行时产生的异响给您生活带来的干扰，物业服务中心深表歉意！🙇

为了彻底消除安全隐患，保障大家的乘梯安全与舒适，我们计划对该电梯进行**停梯检修**。

📅 **检修时间**：
**2025年5月21日（明天） 09:30 - 11:30**

🔧 **检修内容**：
1. 导靴衬垫更换及轨道润滑；
2. 轿厢平衡系统精细化调试；
3. 全面噪音测试。

🚧 **注意事项**：
检修期间，**客梯将暂停使用**，请您移步乘坐**货梯**出行。如您家中有老人、小孩或搬运重物需要协助，请随时联系您的专属管家 **李华 (电话: 138-xxxx-xxxx)**，我们将提供全程帮扶服务。

检修完成后，我们将第一时间恢复运行并在业主群通知。感谢您的理解与支持！

**智慧物业服务中心**
2025年5月20日
  `,
  legal: `
### ⚖️ 合规风险审计报告 (Legal Audit)

#### 1. 🔍 核心风险点识别
* **服务瑕疵责任 (《民法典》第944条)**：员工称“电梯老掉牙”、“我也没办法”，属于未全面履行物业服务合同中的“设施设备维护义务”。若因此导致业主拒缴物业费，物业方在诉讼中可能面临**抗辩权成立**的风险。
* **安全保障义务 (《民法典》第1198条)**：已知电梯异响却未及时围挡或停运检修。若在此期间发生电梯困人或骤降事故，物业公司将被判定为**“未尽安全保障义务”**，需承担主要侵权责任。

#### 2. 🛡️ 避坑指南 & 改进建议
1.  **证据留存**：立即保存本次报修记录、维修工单及采购凭证，证明物业已在积极履行维修义务，并非“不作为”。
2.  **信息公开**：依据《物业管理条例》，对于设施设备的大修或更新，需在显著位置张贴公告，保障业主的**知情权**（Gemini 已为您生成相关公告模板）。
3.  **言行规范**：严禁一线员工使用“设备太老”、“开发商质量差”等推诿性语言，这在法律上可能被视为**“自认违约”**。

#### 3. 📊 风险等级判定
<div class="flex gap-2 mt-2">
  <span class="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">高风险</span>
  <span class="text-slate-400 text-xs flex items-center">建议立即介入整改</span>
</div>
  `
};

// --- 模拟数据：多员工信息与轨迹 ---
const EMPLOYEES = [
  {
    id: "P-8821",
    name: "李华",
    role: "金牌管家",
    status: "巡检中",
    color: "#3b82f6", // Blue
    avatar: "LH",
    trajectory: [
      { x: 10, y: 80, time: "09:00", label: "1号岗亭" },
      { x: 30, y: 60, time: "09:15", label: "3栋地下室" },
      { x: 50, y: 40, time: "09:30", label: "5栋202" },
      { x: 70, y: 50, time: "09:45", label: "游泳池" },
      { x: 90, y: 20, time: "10:00", label: "办公区" },
    ],
    currentPos: { x: 70, y: 50 },
    distance: "2.45 KM"
  },
  {
    id: "E-1024",
    name: "王强",
    role: "工程技师",
    status: "维修中",
    color: "#f59e0b", // Amber
    avatar: "WQ",
    trajectory: [
      { x: 80, y: 10, time: "08:30", label: "工程部" },
      { x: 60, y: 30, time: "09:00", label: "配电房" },
      { x: 50, y: 40, time: "09:45", label: "5栋202" }, // 与李华有交集
      { x: 20, y: 20, time: "10:15", label: "水泵房" },
    ],
    currentPos: { x: 50, y: 40 },
    distance: "1.20 KM"
  },
  {
    id: "S-996",
    name: "张伟",
    role: "安保队长",
    status: "巡逻中",
    color: "#10b981", // Emerald
    avatar: "ZW",
    trajectory: [
      { x: 5, y: 5, time: "08:00", label: "北门" },
      { x: 5, y: 95, time: "08:30", label: "南门" },
      { x: 95, y: 95, time: "09:00", label: "东门" },
      { x: 95, y: 5, time: "09:30", label: "西门" },
      { x: 50, y: 50, time: "10:00", label: "中庭" },
    ],
    currentPos: { x: 50, y: 50 },
    distance: "5.60 KM"
  }
];

const MOCK_AI_ANALYSIS = [
  { 
    id: 1, 
    employeeName: "李华",
    type: "报修", 
    title: "厨房水龙头漏水",
    content: "王先生，您的水龙头已修复，请确认。刚才我顺便检查了角阀，也没有渗水现象。", 
    sentiment: "积极", 
    score: 95, 
    keywords: ["服务规范", "主动检查"],
    audio: "audio_001.mp3"
  },
  { 
    id: 2, 
    employeeName: "王强",
    type: "投诉", 
    title: "3栋2单元电梯异响",
    content: "我也没办法，师傅都忙，这电梯老掉牙了，你再等一天吧，我也只是个传话的。", 
    sentiment: "消极", 
    score: 35, 
    keywords: ["推诿", "言语不耐烦"],
    audio: "audio_002.mp3"
  }
];

const EMOTION_DATA = [
  { name: '正面', value: 75, color: '#10b981' },
  { name: '中性', value: 15, color: '#f59e0b' },
  { name: '负面', value: 10, color: '#ef4444' },
];

const App = () => {
  const [selectedWorkOrder, setSelectedWorkOrder] = useState(MOCK_AI_ANALYSIS[0]);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [currentEmployee, setCurrentEmployee] = useState(EMPLOYEES[0]); 
  
  // AI 状态
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState("");
  const [showModal, setShowModal] = useState(null); 
  const [modalType, setModalType] = useState(null); // 'report' | 'speech' | 'task' | 'prediction' | 'notice' | 'legal'

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Gemini 模拟/真实 调用函数 ---
  const callGemini = async (prompt, systemInstruction, type) => {
    setIsAiLoading(true);
    setModalType(type);
    setAiResult(""); // Clear previous result

    // 1. 如果没有 Key，使用模拟数据 (演示模式)
    if (!apiKey) {
      console.log("No API Key detected. Using mock data for demo.");
      // 模拟网络延迟，增加真实感
      await new Promise(resolve => setTimeout(resolve, 2000));
      setAiResult(MOCK_AI_RESPONSES[type] || "暂无模拟数据");
      setIsAiLoading(false);
      return;
    }

    // 2. 真实 API 调用
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${apiKey}`;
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

  // 1. 生成管理报告
  const generateReport = () => {
    setShowModal(true);
    callGemini(
      `当前数据汇总：健康分88.5，正面情感75%，负面10%。典型正例：水龙头修复及增值检查；典型反例：电梯异响处理时的言语推诿。`,
      `你是一位资深的物业运营总监。请撰写一份视觉美观、结构清晰的《数字化经营管理周报》。`,
      'report'
    );
  };

  // 2. 话术复盘
  const optimizeSpeech = (order) => {
    setShowModal(true);
    callGemini(
      `不规范话术：${order.content}`,
      "你是一位物业礼仪培训师。请指出这段话的不当之处，并给出一个体现“业主至上”精神的标准服务模板。",
      'speech'
    );
  };

  // 3. 智能任务拆解
  const generateTaskBreakdown = (order) => {
    setShowModal(true);
    callGemini(
      `报修项目：${order.title}`,
      "你是一位高级维修技师。请针对此报修项，列出：1. 所需工具清点；2. 标准维修步骤（3-5步）；3. 关键安全风险提示。",
      'task'
    );
  };

  // 4. 业主反馈预判
  const predictFeedback = (order) => {
    setShowModal(true);
    callGemini(
      `员工沟通内容：${order.content}`,
      "你是一位经验丰富的业主画像分析专家。请根据这段沟通内容预判业主的满意度评分（0-100）。",
      'prediction'
    );
  };

  // 5. ✨ AI 应急公告生成 (New)
  const generateNotice = (order) => {
    setShowModal(true);
    callGemini(
      `事件主题：${order.title}。背景：业主投诉有异响，需要停梯维修。`,
      "你是一位物业公关专家。请起草一份张贴在楼栋大堂的《温馨提示》，告知业主因维修需要暂停电梯。语气要诚恳、专业，包含致歉、维修时间（明天上午）、注意事项（走货梯）。",
      'notice'
    );
  };

  // 6. ✨ AI 法律合规审计 (New)
  const assessLegalRisk = (order) => {
    setShowModal(true);
    callGemini(
      `投诉内容：${order.content} (电梯异响，员工推诿)。`,
      "你是一位物业行业法律顾问。请依据《民法典》分析此案例中的法律风险点（如安全保障义务、服务合同违约），并给出避坑建议。",
      'legal'
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 font-sans overflow-hidden selection:bg-blue-500/30">
      {/* Header */}
      <header className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent flex items-center gap-2">
            智慧物业 · AI 数字化管理中心
          </h1>
          <p className="text-slate-500 text-sm">Real-time Service Insight & AI Decision Engine</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={generateReport}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-indigo-900/30 group border border-indigo-400/20"
          >
            <Sparkles size={16} className="group-hover:rotate-12 transition-transform" /> ✨ 生成经营管理报告
          </button>
          <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-2 text-slate-300">
            <Clock size={16} className="text-blue-400" />
            <span className="font-mono">{currentTime}</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-140px)]">
        
        {/* Left: Stats */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-slate-700 transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShieldCheck size={80} />
            </div>
            <h3 className="text-slate-400 text-sm mb-2 flex items-center gap-2 font-bold uppercase tracking-wider">
              <TrendingUp size={16} className="text-emerald-400" /> 服务健康指数
            </h3>
            <div className="text-5xl font-black text-white tracking-tight">88.5</div>
            <div className="mt-2 text-xs text-emerald-400 flex items-center gap-1 font-bold">
               <Activity size={12} /> 较昨日上升 12.4%
            </div>
            <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full w-[88%] shadow-[0_0_12px_rgba(16,185,129,0.4)]"></div>
            </div>
          </div>

          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex-1 hover:border-slate-700 transition-all">
            <h3 className="text-slate-400 text-sm mb-4 font-bold uppercase tracking-wider">语音语调情感透视</h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={EMOTION_DATA}
                    innerRadius={60}
                    outerRadius={75}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {EMOTION_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px'}}
                    itemStyle={{fontSize: '12px'}}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-4">
              {EMOTION_DATA.map(item => (
                <div key={item.name} className="flex justify-between items-center text-[11px]">
                  <span className="flex items-center gap-2 text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: item.color}}></span>
                    {item.name}响应率
                  </span>
                  <span className="font-mono font-bold text-slate-200">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Interactive Map with Multiple Employees */}
        <div className="col-span-12 lg:col-span-6 bg-slate-900 rounded-3xl border border-slate-800 relative p-4 flex flex-col shadow-inner hover:border-slate-700 transition-all">
          <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="text-slate-400 text-sm flex items-center gap-2 font-bold uppercase">
              <MapPin size={16} className="text-red-500" /> 员工动态轨迹（数字孪生模拟）
            </h3>
            <div className="flex gap-2">
               <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30">HD Precision</span>
            </div>
          </div>
          
          <div className="flex-1 bg-slate-950 rounded-2xl relative overflow-hidden border border-slate-800/50">
            {/* Mock Grid */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-5 pointer-events-none">
               {Array(36).fill(0).map((_, i) => <div key={i} className="border-[0.5px] border-white"></div>)}
            </div>

            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-8 transition-all duration-700">
              <path 
                d={`M ${currentEmployee.trajectory.map(p => `${p.x},${p.y}`).join(' L ')}`} 
                stroke={currentEmployee.color}
                strokeWidth="1" 
                fill="none" 
                strokeDasharray="3 3"
              />
              {currentEmployee.trajectory.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="1" fill={currentEmployee.color} />
                  <text x={p.x + 2} y={p.y} fill="#475569" fontSize="2.5" className="font-mono">{p.time}</text>
                </g>
              ))}
              <circle 
                cx={currentEmployee.currentPos.x} 
                cy={currentEmployee.currentPos.y} 
                r="2.5" 
                fill={currentEmployee.color} 
                className="animate-pulse shadow-2xl" 
                style={{filter: `drop-shadow(0 0 5px ${currentEmployee.color})`}}
              />
              <circle cx={currentEmployee.currentPos.x} cy={currentEmployee.currentPos.y} r="5" fill={currentEmployee.color} fillOpacity="0.1" />
            </svg>

            {/* Employee Selector & Info Card */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col lg:flex-row gap-4">
              
              {/* Employee Switcher */}
              <div className="bg-slate-900/90 backdrop-blur-xl p-2 rounded-2xl border border-slate-700/50 shadow-2xl flex gap-2">
                {EMPLOYEES.map(emp => (
                  <button
                    key={emp.id}
                    onClick={() => setCurrentEmployee(emp)}
                    className={`p-2 rounded-xl transition-all flex flex-col items-center gap-1 w-16 ${
                      currentEmployee.id === emp.id 
                      ? 'bg-slate-800 border border-slate-600 shadow-inner scale-105' 
                      : 'hover:bg-slate-800/50 opacity-60 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 transition-colors"
                      style={{backgroundColor: emp.color, borderColor: emp.color}}
                    >
                      {emp.avatar}
                    </div>
                    <span className="text-[9px] font-bold text-slate-400">{emp.name}</span>
                  </button>
                ))}
              </div>

              {/* Current Employee Info */}
              <div className="flex-1 bg-slate-900/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-700/50 shadow-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition-colors duration-500 relative overflow-hidden"
                    style={{background: `linear-gradient(135deg, ${currentEmployee.color}, #1e293b)`}}
                  >
                    <User size={24} className="relative z-10" />
                    <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div>
                    <div className="text-xs font-black tracking-tight">
                      {currentEmployee.id} · {currentEmployee.name} 
                      <span className="font-normal ml-2 px-1.5 py-0.5 rounded text-[10px]" style={{backgroundColor: `${currentEmployee.color}20`, color: currentEmployee.color}}>● {currentEmployee.status}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{currentEmployee.role} | 信号强度：-65dBm (极佳)</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">已覆盖里程</div>
                  <div className="text-lg font-black font-mono" style={{color: currentEmployee.color}}>
                    {currentEmployee.distance}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI Intelligence Hub */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex-1 flex flex-col overflow-hidden hover:border-slate-700 transition-all">
            <h3 className="text-slate-400 text-sm mb-4 flex items-center gap-2 font-bold uppercase">
              <Mic size={16} className="text-purple-500" /> AI 语义实时监听流
            </h3>
            
            <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {MOCK_AI_ANALYSIS.map(item => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedWorkOrder(item)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${
                    selectedWorkOrder.id === item.id 
                    ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                    : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-black ${
                      item.sentiment === '积极' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {item.type} · {item.sentiment}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                      <User size={10} /> {item.employeeName}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-200 mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-400 italic mb-4 line-clamp-2">"{item.content}"</p>
                  
                  {/* ✨ AI 功能按钮区 (Updated Layout) */}
                  <div className="flex flex-wrap gap-2 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={(e) => { e.stopPropagation(); generateTaskBreakdown(item); }}
                      className="text-[10px] bg-slate-800 hover:bg-slate-700 text-blue-400 px-2 py-1.5 rounded-lg flex items-center gap-1 font-bold border border-slate-700 transition-colors"
                      title="生成任务拆解"
                    >
                      <Wrench size={10} /> 任务拆解
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); predictFeedback(item); }}
                      className="text-[10px] bg-slate-800 hover:bg-slate-700 text-purple-400 px-2 py-1.5 rounded-lg flex items-center gap-1 font-bold border border-slate-700 transition-colors"
                      title="预测业主满意度"
                    >
                      <HeartPulse size={10} /> 满意度
                    </button>
                    {item.sentiment === '消极' && (
                      <>
                        <button 
                          onClick={(e) => { e.stopPropagation(); optimizeSpeech(item); }}
                          className="text-[10px] bg-red-500/10 hover:bg-red-500/20 text-red-400 px-2 py-1.5 rounded-lg flex items-center gap-1 font-bold border border-red-500/20 transition-colors"
                          title="优化服务话术"
                        >
                          <MessageSquare size={10} /> 话术改进
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); generateNotice(item); }}
                          className="text-[10px] bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 px-2 py-1.5 rounded-lg flex items-center gap-1 font-bold border border-yellow-500/20 transition-colors"
                          title="生成应急公告"
                        >
                          <Megaphone size={10} /> 公告
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); assessLegalRisk(item); }}
                          className="text-[10px] bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 px-2 py-1.5 rounded-lg flex items-center gap-1 font-bold border border-orange-500/20 transition-colors"
                          title="合规风险审计"
                        >
                          <Scale size={10} /> 风控
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* AI Decision Alert */}
            <div className="mt-4 p-4 bg-slate-950 rounded-2xl border border-slate-800 relative">
               <div className="absolute -top-2 -right-2 bg-blue-600 text-white p-1.5 rounded-full shadow-lg">
                  <Activity size={12} />
               </div>
              <h4 className="text-xs font-black text-blue-400 mb-2 flex items-center gap-1">
                <ShieldCheck size={14} /> AI 系统辅助决策
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {selectedWorkOrder.sentiment === '积极' 
                  ? "当前服务过程高度合规。AI 检测到员工进行了“超预期检查”，建议自动计入年度绩效激励分值。"
                  : "严重预警：沟通中出现消极应对。AI 已根据《客服风险白皮书》自动草拟了一份安抚话术，待主管核准。"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- AI 交互弹窗 (Ultra-Modern Glassmorphism & Cyberpunk HUD) --- */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className={`relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
              (modalType === 'report' || modalType === 'notice') 
              ? 'bg-slate-100 border border-slate-300' 
              : 'bg-slate-900/90 border border-slate-700 shadow-[0_0_50px_rgba(30,58,138,0.5)]'
          }`}>
            
            {/* Modal Header */}
            <div className={`p-6 border-b flex justify-between items-center relative z-20 ${
                (modalType === 'report' || modalType === 'notice') ? 'bg-white border-slate-200' : 'bg-slate-900/80 border-slate-800'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-inner ${
                    (modalType === 'report' || modalType === 'notice') ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 
                    modalType === 'speech' ? 'bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]' :
                    modalType === 'task' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 
                    modalType === 'legal' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.2)]' :
                    'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                }`}>
                  {modalType === 'report' ? <FileText size={24} /> : 
                   modalType === 'notice' ? <Megaphone size={24} /> :
                   modalType === 'speech' ? <MessageSquare size={24} /> :
                   modalType === 'task' ? <Wrench size={24} /> : 
                   modalType === 'legal' ? <Scale size={24} /> : <HeartPulse size={24} />}
                </div>
                <div>
                  <h2 className={`text-xl font-black flex items-center gap-2 ${
                      (modalType === 'report' || modalType === 'notice') ? 'text-slate-900' : 'text-white tracking-wide'
                  }`}>
                    {modalType === 'report' ? '经营管理决策报告' : 
                     modalType === 'notice' ? '应急公告生成器' :
                     modalType === 'speech' ? '智能话术复盘终端' :
                     modalType === 'task' ? '智能任务拆解引擎' : 
                     modalType === 'legal' ? '合规风控审计系统' : '业主满意度预测系统'}
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded ${
                          (modalType === 'report' || modalType === 'notice') ? 'bg-slate-100 text-slate-500 border border-slate-200' : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                          Gemini 2.5 Pro
                      </span>
                      {modalType !== 'report' && modalType !== 'notice' && (
                          <span className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold font-mono">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> ONLINE
                          </span>
                      )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowModal(null)} className={`p-2 rounded-xl transition-colors ${
                    (modalType === 'report' || modalType === 'notice') ? 'hover:bg-slate-100 text-slate-400' : 'hover:bg-slate-800 text-slate-500'
                }`}>
                   <X size={20} />
                </button>
              </div>
            </div>
            
            {/* Modal Content Area */}
            <div className={`flex-1 overflow-y-auto custom-scrollbar relative ${
                (modalType === 'report' || modalType === 'notice') ? 'bg-slate-50' : 'bg-slate-950'
            }`}>
              
              {/* Ultra-Cool HUD Loading State */}
              {isAiLoading && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-md">
                   <div className="relative mb-8">
                      <div className="w-24 h-24 rounded-full border-4 border-slate-800 border-t-blue-500 animate-spin"></div>
                      <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-b-purple-500 animate-[spin_2s_linear_infinite_reverse] absolute top-4 left-4"></div>
                      <Bot size={32} className="text-white absolute top-8 left-8 animate-pulse" />
                   </div>
                   <div className="font-mono text-blue-400 text-sm tracking-[0.2em] animate-pulse">
                      INITIALIZING NEURAL LINK...
                   </div>
                   <div className="mt-2 font-mono text-slate-600 text-xs">
                      PROCESSING {Math.floor(Math.random() * 10000)} DATA POINTS
                   </div>
                </div>
              )}

              <div className="p-8">
                {(modalType === 'report' || modalType === 'notice') ? (
                   // --- Style A: Administrative Confidential Document (Report & Notice) ---
                   <div className="bg-white text-slate-800 p-12 rounded-xl shadow-lg min-h-[600px] border border-slate-200 relative mx-auto max-w-3xl transform transition-transform hover:scale-[1.002] duration-500">
                      {/* Paper Texture Overlay */}
                      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
                      
                      {/* Confidential Watermark (Only for Report) */}
                      {modalType === 'report' && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45 text-slate-900/5 text-9xl font-black pointer-events-none select-none border-4 border-slate-900/5 p-4 rounded-xl">
                           CONFIDENTIAL
                        </div>
                      )}

                      {/* Header Strip */}
                      <div className={`absolute top-0 left-0 w-full h-2 ${modalType === 'notice' ? 'bg-orange-500' : 'bg-slate-800'}`}></div>
                      
                      {/* Document Header */}
                      <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8 mb-10">
                         <div>
                            <div className="flex items-center gap-2 mb-2">
                               <ShieldCheck size={16} className="text-slate-900"/>
                               <span className="text-xs font-bold tracking-[0.2em] uppercase">Smart Property Inc.</span>
                            </div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight font-serif">
                                {modalType === 'report' ? '数字化运营周报' : '社区温馨提示'}
                            </h1>
                            <div className="mt-2 text-sm text-slate-500 font-serif italic">
                                {modalType === 'report' ? 'Internal Management Review - For Authorized Eyes Only' : 'Official Community Announcement'}
                            </div>
                         </div>
                         <div className="text-right">
                            <div className="border border-slate-900 p-2 inline-block">
                               <div className="text-xs font-mono font-bold">DOC ID: {Math.floor(Math.random() * 900000) + 100000}</div>
                               <div className="text-xs font-mono">{new Date().toLocaleDateString()}</div>
                            </div>
                         </div>
                      </div>

                      {/* Markdown Content */}
                      <div className="prose prose-slate prose-lg prose-headings:font-serif prose-headings:font-bold prose-h3:text-slate-900 prose-p:text-slate-700 prose-li:text-slate-700 max-w-none">
                         <div className="whitespace-pre-wrap font-serif leading-8" dangerouslySetInnerHTML={{ 
                             __html: aiResult.replace(/\*\*(.*?)\*\*/g, '<strong class="bg-yellow-100 px-1 text-slate-900">$1</strong>').replace(/\n/g, '<br/>') 
                         }} />
                      </div>

                      {/* Footer signature */}
                      <div className="mt-16 pt-8 border-t border-slate-200 flex justify-between items-end">
                         <div className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">
                            Generated by Gemini 2.5 Pro<br/>
                            AI Analysis Engine v4.2
                         </div>
                         <div className="flex flex-col items-center">
                            <div className="font-dancing-script text-2xl text-slate-400 font-cursive">
                                {modalType === 'report' ? 'Approved' : 'Official Notice'}
                            </div>
                            <div className="w-32 h-px bg-slate-300 mt-1"></div>
                            <div className="text-[10px] text-slate-400 uppercase mt-1">
                                {modalType === 'report' ? 'Project Director' : 'Property Service Center'}
                            </div>
                         </div>
                      </div>
                   </div>
                ) : (
                   // --- Style B: Cyberpunk Holographic Terminal (Real-time AI) ---
                   <div className="relative min-h-[400px]">
                      {/* Grid Background */}
                      <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>

                      <div className="relative z-10">
                          {/* Terminal Top Bar */}
                          <div className="flex items-center gap-2 mb-6 font-mono text-xs text-blue-500/50">
                             <Terminal size={14} />
                             <span>TERMINAL_SESSION_{Math.floor(Math.random() * 9999)}</span>
                             <span className="flex-1 border-b border-blue-500/20 border-dashed mx-2"></span>
                             <span>ENCRYPTED</span>
                          </div>

                          {/* Main Content Card */}
                          <div className={`backdrop-blur-xl border rounded-2xl p-8 shadow-2xl relative overflow-hidden group ${
                              modalType === 'speech' ? 'bg-red-950/20 border-red-500/30' : 
                              modalType === 'task' ? 'bg-blue-950/20 border-blue-500/30' : 
                              modalType === 'legal' ? 'bg-orange-950/20 border-orange-500/30' : 
                              'bg-purple-950/20 border-purple-500/30'
                          }`}>
                              {/* Corner Accents */}
                              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/20 rounded-tl-lg"></div>
                              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/20 rounded-tr-lg"></div>
                              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/20 rounded-bl-lg"></div>
                              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/20 rounded-br-lg"></div>

                              <div className="prose prose-invert prose-lg max-w-none prose-p:text-slate-300 prose-headings:font-black prose-headings:tracking-wide prose-li:text-slate-300">
                                 <div className="whitespace-pre-wrap font-sans leading-relaxed" dangerouslySetInnerHTML={{ 
                                     __html: aiResult
                                        .replace(/### (.*?)\n/g, `<h3 class="flex items-center gap-2 text-white border-b border-white/10 pb-2 mb-4"><span class="text-xl">❖</span> $1</h3>`)
                                        .replace(/\*\*(.*?)\*\*/g, `<span class="text-white font-bold bg-white/10 px-1 rounded">$1</span>`)
                                        .replace(/> (.*?)\n/g, `<div class="border-l-4 border-blue-500 pl-4 py-2 my-4 bg-blue-500/5 italic text-blue-200 rounded-r">$1</div>`) 
                                 }} />
                              </div>
                          </div>

                          {/* Terminal Footer */}
                          <div className="mt-4 flex justify-between items-center font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                             <span className="flex items-center gap-2"><Cpu size={12}/> AI Processing Complete</span>
                             <span className="flex items-center gap-2">Ver 2.5.0 <Fingerprint size={12}/></span>
                          </div>
                      </div>
                   </div>
                )}
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className={`p-6 border-t flex justify-between items-center z-20 relative ${
                 (modalType === 'report' || modalType === 'notice') ? 'bg-slate-50 border-slate-200' : 'bg-slate-900 border-slate-800'
            }`}>
               <div className="flex gap-2">
                  {(modalType === 'report' || modalType === 'notice') && !isAiLoading && (
                     <>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-white hover:shadow transition-all border border-transparent hover:border-slate-200">
                           <Printer size={14} /> 打印
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-white hover:shadow transition-all border border-transparent hover:border-slate-200">
                           <Download size={14} /> 导出 PDF
                        </button>
                     </>
                  )}
               </div>
              <button 
                onClick={() => setShowModal(null)}
                className={`px-8 py-3 rounded-xl text-sm font-black tracking-wide transition-all shadow-lg hover:scale-105 active:scale-95 ${
                    (modalType === 'report' || modalType === 'notice') 
                    ? 'bg-slate-900 text-white hover:bg-slate-800' 
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-blue-900/50'
                }`}
              >
                {(modalType === 'report' || modalType === 'notice') ? '关闭文档' : '确认指令'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&display=swap');
        .font-cursive { font-family: 'Dancing Script', cursive; }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
        }
        
        /* Typography Enhancements for Cyberpunk Mode */
        .prose-invert h3 { margin-top: 2em !important; text-shadow: 0 0 10px rgba(255,255,255,0.3); }
        .prose-invert ul { list-style: none; padding-left: 0; }
        .prose-invert li { position: relative; padding-left: 1.5em; margin-bottom: 0.5em; }
        .prose-invert li::before { 
            content: "▹"; 
            position: absolute; 
            left: 0; 
            color: #60a5fa; 
            text-shadow: 0 0 5px #60a5fa;
        }
      `}} />
    </div>
  );
};

export default App;