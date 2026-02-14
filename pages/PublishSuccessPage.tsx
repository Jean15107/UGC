
import React from 'react';
import { 
  CheckCircle2, Share2, TrendingUp, Wallet, 
  ArrowRight, Sparkles, Trophy, Home
} from 'lucide-react';
import { GameConfig } from '../types';

interface PublishSuccessPageProps {
  config: GameConfig;
  onFinish: () => void;
}

const PublishSuccessPage: React.FC<PublishSuccessPageProps> = ({ config, onFinish }) => {
  return (
    <div className="fixed inset-0 bg-[#0c001c] z-[100] flex flex-col overflow-hidden">
      
      {/* Scrollable Content Wrapper */}
      <div className="flex-1 overflow-y-auto px-6 py-12 flex flex-col items-center">
        
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 animate-bounce shrink-0">
          <CheckCircle2 size={40} className="text-green-500" />
        </div>

        <h1 className="text-2xl font-black mb-1">发布成功！</h1>
        <p className="text-gray-400 text-xs mb-8 text-center max-w-xs">您的玩法《{config.protein.name}》已同步至广场</p>

        <div className="w-full max-w-sm space-y-4 text-left pb-40">
          {/* Revenue Estimate Card */}
          <div className="glass-panel p-6 rounded-[2rem] bg-gradient-to-br from-purple-600/20 to-transparent border-purple-500/30 relative overflow-hidden shadow-2xl">
            <Sparkles className="absolute -right-4 -top-4 text-purple-400 opacity-20" size={80} />
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-2 text-purple-400 text-[10px] font-black uppercase tracking-widest">
                <TrendingUp size={12} /> 预估首周收益
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black">2.4k</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase">Diamonds</span>
              </div>
              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex justify-between text-[8px] text-gray-500 font-black uppercase tracking-wider">
                  <span>流量推荐指数</span>
                  <span className="text-green-400">🔥 Top 10%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[92%] h-full bg-gradient-to-r from-purple-500 to-pink-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Configuration Summary Card */}
          <div className="glass-panel p-5 rounded-3xl border-white/5 space-y-4 bg-white/[0.02]">
            <h3 className="text-[9px] font-black text-gray-500 uppercase tracking-widest">核心逻辑摘要</h3>
            <div className="space-y-3">
               <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">玩法类型</span>
                  <span className="text-[11px] font-bold text-white">{config.dna.coreMechanism}</span>
               </div>
               <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">积分代称</span>
                  <span className="text-[11px] font-bold text-purple-400">[{config.rna.pointName}]</span>
               </div>
               <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">互动触达</span>
                  <span className="text-[11px] font-bold text-white">麦位 + 观众</span>
               </div>
            </div>
            <div className="pt-3 border-t border-white/5 flex flex-wrap gap-2">
               <div className="px-2 py-1 bg-white/5 rounded-lg text-[8px] text-gray-500 font-bold border border-white/5">自动结算</div>
               <div className="px-2 py-1 bg-white/5 rounded-lg text-[8px] text-gray-500 font-bold border border-white/5">商业化闭环</div>
               <div className="px-2 py-1 bg-white/5 rounded-lg text-[8px] text-gray-500 font-bold border border-white/5">AI 托管</div>
            </div>
          </div>
          
          <div className="glass-panel p-5 rounded-3xl border-white/5 text-center">
             <p className="text-[10px] text-gray-500 italic leading-relaxed">"玩法已在审核中，你可以先进入预览房间试玩。"</p>
          </div>
        </div>
      </div>

      {/* Floating Bottom Actions */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0c001c] via-[#0c001c]/90 to-transparent space-y-3">
        <button className="w-full h-14 bg-white text-black rounded-2xl font-black text-sm shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all">
          <Share2 size={18} /> 分享并上线房间
        </button>
        <button 
          onClick={onFinish}
          className="w-full h-14 glass-panel rounded-2xl font-black text-sm border-white/10 flex items-center justify-center gap-3 active:scale-95 transition-all text-gray-400"
        >
          <Home size={18} /> 返回创作者首页
        </button>
      </div>
    </div>
  );
};

export default PublishSuccessPage;
