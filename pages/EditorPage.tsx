
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, Send, Palette, Zap, Box, Settings, Sparkles, PlusCircle, Maximize2, Users, Layout, Trophy, ChevronUp, ChevronDown, MoreHorizontal, MessageCircle, Heart, Gift, X, ChevronRight, Wand2, Star, ShoppingBag
} from 'lucide-react';
import { GameConfig, GameRNA, GameProtein, SeatPos } from '../types';

interface EditorPageProps {
  initialConfig: GameConfig;
  onBack: () => void;
  onPublish: (config: GameConfig) => void;
}

const VISUAL_PRESETS = [
  { name: '赛博', url: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=400' },
  { name: '摩天轮', url: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&q=80&w=400' },
  { name: '梦幻游乐园', url: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=400' },
  { name: '古风', url: 'https://images.unsplash.com/photo-1528164344705-4754268799ce?auto=format&fit=crop&q=80&w=400' },
  { name: '清新', url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400' },
  { name: '极简', url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=400' },
];

const EditorPage: React.FC<EditorPageProps> = ({ initialConfig, onBack, onPublish }) => {
  const [config, setConfig] = useState<GameConfig>(initialConfig);
  const [activeTab, setActiveTab] = useState<'visual' | 'scoring' | 'components' | 'basic' | 'seats'>('visual');
  const [isConsoleExpanded, setIsConsoleExpanded] = useState(false);
  const [isRotating, setIsRotating] = useState(true);
  const [rotationAngle, setRotationAngle] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isRotating) {
      interval = setInterval(() => {
        setRotationAngle(prev => (prev + 0.3) % 360);
      }, 30);
    }
    return () => clearInterval(interval);
  }, [isRotating]);

  const updateRNA = (updates: Partial<GameRNA>) => {
    setConfig(prev => ({ ...prev, rna: { ...prev.rna, ...updates } }));
  };

  const updateProtein = (updates: Partial<GameProtein>) => {
    setConfig(prev => ({ ...prev, protein: { ...prev.protein, ...updates } }));
  };

  const isFerrisWheel = config.protein.seatLayoutType === 'ferris_wheel';
  const seats = config.protein.seats;
  const hostSeat = seats.find(s => s.label === '群主') || seats[seats.length - 1];
  const peripheralSeats = seats.filter(s => s.id !== hostSeat.id);

  return (
    <div className="fixed inset-0 bg-[#0c001c] flex flex-col h-screen overflow-hidden safe-top">
      <style>{`
        .ferris-wheel-stage {
          position: relative;
          width: 320px;
          height: 320px;
        }
        .wheel-rim {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 280px;
          height: 280px;
          border: 4px solid rgba(255, 255, 255, 0.15);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 30px rgba(168, 85, 247, 0.2), inset 0 0 30px rgba(168, 85, 247, 0.2);
        }
        .pod-container {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 70px;
          height: 60px;
          margin-top: -30px;
          margin-left: -35px;
          background: linear-gradient(135deg, rgba(219, 39, 119, 0.4), rgba(168, 85, 247, 0.4));
          backdrop-filter: blur(8px);
          border: 2px solid rgba(255, 255, 255, 0.4);
          border-radius: 18px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }
        .host-pod {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 4px solid #facc15;
          box-shadow: 0 0 20px rgba(250, 204, 21, 0.4);
        }
      `}</style>

      {/* Persistent Top Actions Overlay */}
      <div className="fixed top-4 left-4 right-4 z-[60] flex items-center justify-between pointer-events-none">
        <button 
          onClick={onBack} 
          className="p-3 glass-panel rounded-full pointer-events-auto active:scale-90 transition-transform bg-black/40 backdrop-blur-xl border-white/10"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => onPublish(config)}
          className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-black text-xs shadow-xl shadow-purple-600/30 pointer-events-auto active:scale-95 transition-all"
        >
          完成发布
        </button>
      </div>

      {/* 1. Real-time Game Preview */}
      <div 
        className={`relative transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden shrink-0 ${
          isConsoleExpanded 
            ? 'h-[35vh] mt-16 mx-4 rounded-[3rem] shadow-2xl border border-white/10 ring-8 ring-purple-500/10' 
            : 'h-full w-full'
        }`}
      >
        <img src={config.protein.visuals.background} className="absolute inset-0 w-full h-full object-cover transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-purple-900/30 to-black/70 backdrop-blur-[1px]" />

        {/* Interaction UI Overlay */}
        <div className="relative z-10 w-full h-full flex flex-col p-4 pointer-events-none">
          {/* Header Info */}
          <div className={`mt-12 transition-all duration-500 flex items-center justify-between pointer-events-auto ${isConsoleExpanded ? 'scale-75 origin-top opacity-60' : ''}`}>
             <div className="flex items-center gap-2 bg-black/40 p-1 rounded-full backdrop-blur-md pr-3 border border-white/5">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
                  <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=Admin" />
                </div>
                <div>
                   <p className="text-[10px] font-black text-white">{config.protein.name}</p>
                   <p className="text-[7px] text-white/50">实时预览中 · DNA: {config.id.split('_')[1]}</p>
                </div>
             </div>
             <div className="flex gap-2">
                <div className="bg-purple-600/20 text-purple-400 text-[8px] font-black px-2 py-1 rounded-full border border-purple-500/20">预览模式</div>
                <div className="bg-black/40 p-2 rounded-full backdrop-blur-md border border-white/5"><MoreHorizontal size={14} /></div>
             </div>
          </div>

          {/* Central Stage */}
          <div className={`flex-1 flex flex-col items-center justify-center transition-all duration-700 ${isConsoleExpanded ? 'scale-[0.4] -translate-y-12' : ''}`}>
            {isFerrisWheel ? (
              <div className="ferris-wheel-stage">
                <div className="wheel-rim" />
                
                {/* Rotating Structure */}
                <div 
                  className="absolute inset-0"
                  style={{ transform: `rotate(${rotationAngle}deg)` }}
                >
                   {peripheralSeats.map((seat, idx) => {
                     const angle = (idx * 360) / peripheralSeats.length;
                     return (
                       <div 
                        key={seat.id}
                        className="absolute"
                        style={{
                          top: '50%',
                          left: '50%',
                          transform: `rotate(${angle}deg) translateY(-140px)`
                        }}
                       >
                          {/* Pod with Counter-Rotation to keep avatar upright */}
                          <div style={{ transform: `rotate(-${rotationAngle + angle}deg)` }}>
                             <div className="pod-container">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white/30 backdrop-blur-md rounded-full w-2 h-2" />
                                <div className="w-10 h-10 rounded-full border-2 border-white/40 overflow-hidden bg-slate-800">
                                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seat.label || idx}`} className="w-full h-full object-cover" />
                                </div>
                                <span className="text-[8px] font-black text-white mt-1 whitespace-nowrap">{seat.label || '幸运座舱'}</span>
                             </div>
                          </div>
                       </div>
                     );
                   })}
                </div>

                {/* Central Host Seat */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                   <div className="pod-container host-pod bg-yellow-500/20 overflow-hidden">
                      <div className="w-14 h-14 rounded-full bg-slate-900 border-2 border-white/40 overflow-hidden">
                         <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Host" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute bottom-1 bg-yellow-400 text-black text-[7px] font-black px-2 py-0.5 rounded-full uppercase">群主</div>
                   </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4 px-4">
                 {seats.map(seat => (
                   <div key={seat.id} className="w-14 h-14 rounded-full border-2 border-white/10 glass-panel" />
                 ))}
              </div>
            )}

            {/* Lottery Controls */}
            {isFerrisWheel && !isConsoleExpanded && (
              <div className="mt-12 flex gap-4 pointer-events-auto">
                 <button className="flex flex-col items-center px-8 py-3 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-2xl shadow-[0_10px_20px_rgba(37,99,235,0.3)] border-t border-white/40 active:scale-90 transition-all">
                    <span className="text-xs font-black text-white tracking-wider">开启 1 次</span>
                    <span className="text-[9px] text-white/80 mt-1 flex items-center gap-1">💎 {config.rna.basePoints}</span>
                 </button>
                 <button className="flex flex-col items-center px-8 py-3 bg-gradient-to-b from-pink-400 to-rose-600 rounded-2xl shadow-[0_10px_20px_rgba(225,29,72,0.3)] border-t border-white/40 active:scale-90 transition-all">
                    <span className="text-xs font-black text-white tracking-wider">开启 10 次</span>
                    <span className="text-[9px] text-white/80 mt-1 flex items-center gap-1">💎 {config.rna.basePoints * 10}</span>
                 </button>
              </div>
            )}
          </div>

          {/* Bottom Interaction */}
          <div className={`mt-auto pointer-events-auto flex items-center justify-between pb-6 transition-all duration-500 ${isConsoleExpanded ? 'opacity-0 translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
             <div className="flex-1 mr-4">
                <div className="bg-black/40 px-6 py-4 rounded-full flex items-center text-[11px] text-white/50 border border-white/10 shadow-lg">说点什么..</div>
             </div>
             <div className="flex gap-3">
                <button className="w-11 h-11 bg-purple-600/40 rounded-full flex items-center justify-center border border-white/10 backdrop-blur-md"><Star size={20} className="text-purple-300" /></button>
                <button className="w-11 h-11 bg-yellow-500/40 rounded-full flex items-center justify-center border border-white/10 backdrop-blur-md"><Gift size={20} className="text-yellow-300" /></button>
                <button 
                  onClick={() => setIsConsoleExpanded(true)} 
                  className="px-6 bg-white text-black text-[11px] font-black rounded-full shadow-2xl hover:bg-gray-100 active:scale-95 transition-all h-11"
                >
                  实时调优
                </button>
             </div>
          </div>

          {/* Floating Action */}
          {!isConsoleExpanded && (
            <div className="absolute right-6 bottom-24 pointer-events-auto">
              <button className="glass-panel p-3 flex flex-col items-center rounded-3xl border-purple-500/40 shadow-2xl animate-pulse">
                 <ShoppingBag size={24} className="text-purple-400" />
                 <span className="text-[8px] font-black mt-1 uppercase tracking-widest">{config.rna.blindBox.name}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. Control Console */}
      <div 
        className={`flex-1 bg-[#0c001c] transition-all duration-700 z-40 flex flex-col border-t border-white/10 ${
          isConsoleExpanded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div onClick={() => setIsConsoleExpanded(false)} className="w-full flex flex-col items-center py-4 cursor-pointer hover:bg-white/5 transition-colors shrink-0">
          <div className="w-12 h-1 bg-white/20 rounded-full mb-1" />
          <span className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">收起调校面板</span>
        </div>

        {/* Console Navigation */}
        <div className="flex gap-2 px-6 overflow-x-auto no-scrollbar py-2 border-b border-white/5 shrink-0">
           {[
             { id: 'visual', label: '视觉场景', icon: Palette },
             { id: 'scoring', label: '核心数值', icon: Zap },
             { id: 'components', label: '商业组件', icon: Box },
             { id: 'basic', label: '基础信息', icon: Settings },
           ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-2xl text-[11px] font-black transition-all ${
                  activeTab === tab.id 
                    ? 'bg-purple-600 text-white shadow-xl shadow-purple-600/30' 
                    : 'bg-white/5 text-gray-500 border border-white/5'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
           ))}
        </div>

        {/* Scrollable Panel */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-24 custom-scrollbar scroll-smooth">
           {activeTab === 'visual' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                 <div className="space-y-4">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">预设背景方案</p>
                    <div className="grid grid-cols-3 gap-3">
                      {VISUAL_PRESETS.map((preset) => (
                        <button 
                          key={preset.name}
                          onClick={() => updateProtein({ visuals: { ...config.protein.visuals, background: preset.url } })}
                          className={`relative aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all active:scale-95 ${config.protein.visuals.background === preset.url ? 'border-purple-500 ring-4 ring-purple-500/20' : 'border-white/5'}`}
                        >
                           <img src={preset.url} className="w-full h-full object-cover" />
                           <div className="absolute inset-x-0 bottom-0 p-2 bg-black/60 backdrop-blur-md">
                              <span className="text-[8px] font-black text-white">{preset.name}</span>
                           </div>
                        </button>
                      ))}
                    </div>
                 </div>

                 <div className="glass-panel p-6 rounded-[2.5rem] space-y-4 bg-gradient-to-br from-white/5 to-transparent border-white/10">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                       <Wand2 size={12} className="text-purple-400" /> AI 视觉深度重构
                    </p>
                    <textarea 
                      className="w-full bg-black/40 p-5 rounded-2xl text-[11px] outline-none h-32 border border-white/5 focus:border-purple-500/50 resize-none text-gray-300 leading-relaxed" 
                      placeholder="描述你想要的更具体的氛围，例如：'一个漂浮在霓虹雨中的赛博摩天轮'..." 
                      value={config.protein.customPrompt} 
                      onChange={e => updateProtein({customPrompt: e.target.value})}
                    />
                    <button className="w-full py-4 bg-purple-600 rounded-2xl text-[11px] font-black shadow-xl shadow-purple-600/30 flex items-center justify-center gap-3 active:scale-95 transition-all">
                       <Sparkles size={16} /> 立即生成视觉资源并同步
                    </button>
                 </div>
              </div>
           )}

           {activeTab === 'scoring' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="glass-panel p-6 rounded-[2.5rem] space-y-6 bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
                  <div className="space-y-2">
                     <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">代币显示名称</label>
                     <input 
                       className="w-full bg-white/5 border border-white/10 px-5 py-4 rounded-2xl text-[12px] outline-none focus:border-purple-500 text-white transition-all font-bold" 
                       value={config.rna.pointName} 
                       onChange={e => updateRNA({pointName: e.target.value})} 
                     />
                  </div>

                  <div className="space-y-4 pt-2">
                    <NumericInput label="基础消耗 (1次)" value={config.rna.basePoints} onChange={(v:any) => updateRNA({basePoints: v})} min={1} max={999} step={1} />
                    <NumericInput label="SSS大奖爆率" value={config.rna.critChance * 100} unit="%" onChange={(v:any) => updateRNA({critChance: v/100})} min={0.1} max={100} step={0.1} />
                    <NumericInput label="最高奖励倍数" value={config.rna.critMultiplier} unit="X" onChange={(v:any) => updateRNA({critMultiplier: v})} min={1} max={1000} step={10} />
                  </div>
                </div>

                <div className="space-y-3 px-2">
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">玩法深度策略</p>
                  {['开启轮盘旋转物理模型', '中奖全服横幅跑马灯', '首充爆率提升权重'].map(rule => (
                    <div key={rule} className="glass-panel p-5 rounded-2xl flex items-center justify-between border-white/5 active:bg-white/10 transition-colors cursor-pointer group">
                       <span className="text-[11px] font-black text-white/80">{rule}</span>
                       <div className="w-10 h-6 bg-purple-600/40 rounded-full relative p-1">
                          <div className="w-4 h-4 bg-white rounded-full ml-auto shadow-md" />
                       </div>
                    </div>
                  ))}
                </div>
              </div>
           )}

           {activeTab === 'components' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                 <ComponentCard title="盲盒" data={config.rna.blindBox} />
                 <ComponentCard title="红包" data={config.rna.redPacket} triggerLabel="触发条件" />
                 <ComponentCard title="PK" data={config.rna.pkMode} triggerLabel="PK启动点" isPK={true} />
              </div>
           )}
        </div>
      </div>
    </div>
  );
};

const NumericInput = ({ label, value, unit = "", onChange, min, max, step = 1 }: any) => (
  <div className="flex items-center justify-between text-[11px]">
    <span className="text-gray-400 font-bold uppercase tracking-wide">{label}</span>
    <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-1 px-4 border border-white/10">
       <button onClick={() => onChange(Math.max(min, value - step))} className="text-purple-400 font-black text-xl p-2 active:scale-75 transition-transform">-</button>
       <span className="font-black text-white min-w-[60px] text-center text-[13px]">{value}{unit}</span>
       <button onClick={() => onChange(Math.min(max, value + step))} className="text-purple-400 font-black text-xl p-2 active:scale-75 transition-transform">+</button>
    </div>
  </div>
);

const ComponentCard = ({ title, data, triggerLabel = "逻辑点", isPK = false }: any) => (
  <div className="glass-panel p-6 rounded-[2.5rem] border-white/5 space-y-4 hover:bg-white/5 transition-all cursor-pointer group">
     <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
           <div className="w-14 h-14 rounded-[1.5rem] bg-purple-500/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
             {title === '盲盒' ? '🎁' : title === '红包' ? '🧧' : '⚔️'}
           </div>
           <div>
              <p className="text-[9px] text-gray-600 font-black uppercase tracking-widest">{title}挂载点</p>
              <span className="text-[14px] font-black text-white">{data.name}</span>
           </div>
        </div>
        <ChevronRight size={18} className="text-gray-600" />
     </div>
     <div className="pl-6 space-y-2 text-[11px] text-gray-500 border-l-2 border-purple-500/20 ml-7">
        <div className="flex items-center justify-between">
           <span className="font-medium">{triggerLabel}：</span>
           <span className="text-purple-400 font-black">[{data.threshold || data.onlineTrigger || data.trigger}]</span>
        </div>
     </div>
  </div>
);

export default EditorPage;
