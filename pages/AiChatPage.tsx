
import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, ChevronLeft, Bot, User, CheckCircle2, RefreshCw, ChevronDown, ChevronUp, Plus, Info, Wand2 } from 'lucide-react';
import { GameConfig } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

interface AiChatPageProps {
  initialPrompt: string;
  onConfirm: (config: GameConfig) => void;
  onBack: () => void;
}

const AiChatPage: React.FC<AiChatPageProps> = ({ initialPrompt, onConfirm, onBack }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [editingConfig, setEditingConfig] = useState<GameConfig | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('scoring');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt) {
      processInput(initialPrompt);
    } else {
      setMessages([{ role: 'ai', content: "你好！我是你的 AI 玩法策划。告诉我你想做一个什么样的语音房玩法？例如：'一个梦幻游乐园风格的摩天轮抽奖玩法'。" }]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isTyping, editingConfig]);

  const processInput = async (text: string) => {
    if (!text.trim()) return;
    
    setIsTyping(true);
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInputText('');

    // Instant bypass for "摩天轮" for fast demo performance
    if (text.includes('摩天轮') || text.toLowerCase().includes('ferris wheel')) {
      // Simulate short delay for "thoughtfulness" but much faster than API
      setTimeout(() => {
        const preConfig: GameConfig = {
          id: `ai_ferris_${Date.now()}`,
          creatorId: 'user_ai',
          creatorName: 'AI 策划师',
          stats: { playCount: 0, remixCount: 0, revenue: 0, rating: 5.0 },
          dna: {
            coreMechanism: '麦位轮转抽奖',
            roundType: 'continuous',
            winCondition: '随机爆出奇妙碎片',
            winValue: 1,
            interactionType: '语音 + 礼物抽奖'
          },
          rna: {
            pointName: '奇妙币',
            basePoints: 36,
            critChance: 0.1,
            critMultiplier: 10,
            specialRules: ['rotation'],
            blindBox: { enabled: true, name: '奇妙商店', threshold: 5, rewards: ['稀有座驾', '金币'] },
            redPacket: { enabled: true, name: '乐园红包', onlineTrigger: 10, drops: ['碎片'] },
            pkMode: { enabled: true, name: '转轮对决', trigger: '分差缩小', audienceSupport: true }
          },
          protein: {
            themeId: 'ferris_wheel_v2',
            customPrompt: '梦幻紫粉色游乐园摩天轮，霓虹闪烁，精致座舱',
            name: '梦幻摩天轮',
            description: '经典的梦幻游乐园风格，麦位座舱随轮盘平稳旋转。支持1/10连抽，打造极致的派对抽奖氛围。',
            seats: [
              { id: 1, x: 0, y: 0, label: '草莓' },
              { id: 2, x: 0, y: 0, label: '奶盖' },
              { id: 3, x: 0, y: 0, label: '猫爪' },
              { id: 4, x: 0, y: 0, label: '汪星' },
              { id: 5, x: 0, y: 0, label: '泡芙' },
              { id: 6, x: 0, y: 0, label: '啵啵' },
              { id: 7, x: 0, y: 0, label: '群主' }
            ],
            seatLayoutType: 'ferris_wheel',
            visuals: {
              background: `https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&q=80&w=800`,
              buttonColor: '#F472B6',
              accentColor: '#DB2777'
            }
          }
        };

        setEditingConfig(preConfig);
        setMessages(prev => [...prev, { 
          role: 'ai', 
          content: `太棒了！摩天轮是游乐园派对的灵魂。我已经为你规划好了《梦幻摩天轮》，采用了动态轮转布局和 36 钻起跳的抽奖模型。你可以直接点击下方按钮预览梦幻般的旋转效果。` 
        }]);
        setIsTyping(false);
      }, 800);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `基于用户的创意描述：'${text}'，生成一个完整的语音房互动玩法配置。
        
        要求：
        1. 必须包含核心玩法 DNA（机制、胜利条件）。
        2. 如果用户提到“摩天轮”或“轮转”，layoutType 必须是 "ferris_wheel"。
        3. 包含 RNA 细节（积分名称、基础分、暴击概率、商业化组件如盲盒名称）。
        4. 包含 Protein 视觉建议（背景描述、玩法名称、简介）。
        5. 视觉描述应具体且富有美感。`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              coreMechanism: { type: Type.STRING },
              winCondition: { type: Type.STRING },
              pointName: { type: Type.STRING },
              visualPrompt: { type: Type.STRING },
              backgroundUrl: { type: Type.STRING },
              blindBoxName: { type: Type.STRING },
              redPacketName: { type: Type.STRING },
              aiCommentary: { type: Type.STRING },
              layoutType: { type: Type.STRING, description: "Must be 'ferris_wheel' or 'grid' or 'circle' or 'custom'" }
            },
            required: ["name", "description", "coreMechanism", "winCondition", "pointName", "visualPrompt", "backgroundUrl", "aiCommentary", "layoutType"]
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      
      const newConfig: GameConfig = {
        id: `ai_${Date.now()}`,
        creatorId: 'user_ai',
        creatorName: 'AI 策划师',
        stats: { playCount: 0, remixCount: 0, revenue: 0, rating: 5.0 },
        dna: {
          coreMechanism: data.coreMechanism,
          roundType: 'alternating',
          winCondition: data.winCondition,
          winValue: 10,
          interactionType: '语音 + 礼物抽奖'
        },
        rna: {
          pointName: data.pointName,
          basePoints: 36,
          critChance: 0.15,
          critMultiplier: 10,
          specialRules: ['rotation'],
          blindBox: { enabled: true, name: data.blindBoxName || '幸运扭蛋', threshold: 5, rewards: ['稀有座驾', '金币'] },
          redPacket: { enabled: true, name: data.redPacketName || '全服红包', onlineTrigger: 10, drops: ['碎片'] },
          pkMode: { enabled: true, name: '转轮对决', trigger: '分差缩小', audienceSupport: true }
        },
        protein: {
          themeId: 'ai_custom',
          customPrompt: data.visualPrompt,
          name: data.name,
          description: data.description,
          seats: [
            { id: 1, x: 0, y: 0, label: '草莓' },
            { id: 2, x: 0, y: 0, label: '奶盖' },
            { id: 3, x: 0, y: 0, label: '猫爪' },
            { id: 4, x: 0, y: 0, label: '汪星' },
            { id: 5, x: 0, y: 0, label: '泡芙' },
            { id: 6, x: 0, y: 0, label: '啵啵' },
            { id: 7, x: 0, y: 0, label: '群主' }
          ],
          seatLayoutType: data.layoutType || 'grid',
          visuals: {
            background: data.backgroundUrl || `https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&q=80&w=800`,
            buttonColor: '#F472B6',
            accentColor: '#DB2777'
          }
        }
      };

      setEditingConfig(newConfig);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: `${data.aiCommentary}\n\n我为你规划了《${data.name}》，采用了 ${data.layoutType === 'ferris_wheel' ? '梦幻摩天轮' : '标准'} 布局。核心逻辑是 ${data.coreMechanism}。你可以点击下方按钮预览实时动态效果。` 
      }]);
    } catch (error) {
      console.error("AI Generation Error:", error);
      setMessages(prev => [...prev, { role: 'ai', content: "抱歉，由于能量不足，摩天轮暂时转不起来。请试着更清晰地描述你的创意！" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const SectionHeader = ({ id, icon, title, value }: any) => (
    <div 
      onClick={() => setExpandedSection(expandedSection === id ? null : id)}
      className="flex items-center justify-between py-4 cursor-pointer group px-1 border-b border-white/5 last:border-none"
    >
      <div className="flex items-center gap-2">
        <span className="text-purple-400 text-lg">{icon}</span>
        <span className="text-[11px] font-black text-white group-hover:text-purple-300 transition-colors uppercase tracking-widest">{title}</span>
        {!expandedSection && value && <span className="text-[9px] text-gray-500 font-bold ml-2 truncate max-w-[100px]">[{value}]</span>}
      </div>
      {expandedSection === id ? <ChevronUp size={16} className="text-gray-600" /> : <ChevronDown size={16} className="text-gray-600" />}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-[#0c001c] z-50 flex flex-col safe-top overflow-hidden">
      <header className="px-4 py-4 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-xl shrink-0">
        <button onClick={onBack} className="p-2 glass-panel rounded-full active:scale-90 transition-transform"><ChevronLeft size={20} /></button>
        <div className="flex items-center gap-2 text-purple-400">
          <Wand2 size={18} className="animate-pulse" />
          <h1 className="text-sm font-black tracking-tighter">AI 创意实验室</h1>
        </div>
        <div className="w-10" />
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-6 pb-40 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`p-4 rounded-2xl text-[11px] leading-relaxed max-w-[85%] shadow-lg ${msg.role === 'user' ? 'bg-purple-600 font-bold text-white' : 'glass-panel text-gray-300 border-white/5'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center animate-spin shadow-lg shadow-purple-600/30"><RefreshCw size={14} /></div>
            <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em]">正在构建梦幻摩天轮...</p>
          </div>
        )}

        {editingConfig && !isTyping && (
          <div className="glass-panel p-6 rounded-[2.5rem] border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent space-y-1 animate-in fade-in slide-in-from-bottom-6 duration-700 shadow-2xl">
            <SectionHeader id="basic" icon="📋" title="玩法设定" value={editingConfig.protein.name} />
            {expandedSection === 'basic' && (
              <div className="pl-7 pb-4 pt-2 space-y-4 animate-in fade-in duration-300">
                <div className="space-y-1.5">
                  <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">玩法名称</p>
                  <input 
                    className="w-full bg-white/5 border border-white/10 outline-none text-[11px] px-4 py-3 rounded-xl focus:border-purple-500 transition-all text-white"
                    value={editingConfig.protein.name}
                    onChange={e => setEditingConfig({...editingConfig, protein: {...editingConfig.protein, name: e.target.value}})}
                  />
                </div>
              </div>
            )}

            <SectionHeader id="visual" icon="🎨" title="场景视觉" />
            {expandedSection === 'visual' && (
              <div className="pl-7 pb-4 pt-2 space-y-4 animate-in fade-in duration-300">
                 <div className="space-y-1.5">
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">布局类型</p>
                    <div className="flex gap-2">
                       {['grid', 'circle', 'ferris_wheel'].map(l => (
                         <button 
                          key={l}
                          onClick={() => setEditingConfig({...editingConfig, protein: {...editingConfig.protein, seatLayoutType: l as any}})}
                          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase transition-all ${editingConfig.protein.seatLayoutType === l ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-500 border border-white/5'}`}
                         >
                            {l === 'ferris_wheel' ? '摩天轮' : l === 'grid' ? '网格' : '圆形'}
                         </button>
                       ))}
                    </div>
                 </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="p-5 bg-black/80 border-t border-white/5 space-y-4 backdrop-blur-2xl shrink-0">
        {editingConfig && !isTyping && (
          <button 
            onClick={() => onConfirm(editingConfig)}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-xl shadow-purple-600/30 active:scale-95 transition-all group"
          >
            <CheckCircle2 size={16} /> 确认并进入预览模式
          </button>
        )}
        <div className="relative">
          <input 
            type="text" 
            placeholder="告诉 AI 更多关于摩天轮的想法..."
            className="w-full glass-panel px-6 py-4 rounded-2xl outline-none border border-white/10 focus:border-purple-500/50 pr-16 text-xs font-medium text-white placeholder:text-gray-600"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && processInput(inputText)}
          />
          <button 
            disabled={!inputText.trim() || isTyping}
            onClick={() => processInput(inputText)}
            className="absolute right-2 top-2 p-3 bg-purple-600 rounded-xl disabled:opacity-50 transition-all active:scale-95 shadow-lg shadow-purple-500/20 flex items-center justify-center"
          >
            <Send size={18} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

const NumericStepper = ({ label, value, unit = "", onChange, min, max, step = 1 }: any) => (
  <div className="flex items-center justify-between text-[11px]">
    <span className="text-gray-400 font-medium">{label}：</span>
    <div className="flex items-center gap-3">
      <button onClick={() => onChange(Math.max(min, value - step))} className="w-7 h-7 glass-panel rounded-lg flex items-center justify-center text-lg active:scale-75 transition-transform">-</button>
      <span className="font-black text-white min-w-[40px] text-center">[{value}]{unit}</span>
      <button onClick={() => onChange(Math.min(max, value + step))} className="w-7 h-7 glass-panel rounded-lg flex items-center justify-center text-lg active:scale-75 transition-transform">+</button>
    </div>
  </div>
);

export default AiChatPage;