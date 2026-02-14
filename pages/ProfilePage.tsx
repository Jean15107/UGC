
import React from 'react';
import { 
  Trophy, TrendingUp, Users, Wallet, 
  ArrowUpRight, PlayCircle, Share2, Settings,
  Crown, Gem
} from 'lucide-react';
import { MOCK_GAMES } from '../constants';

const ProfilePage: React.FC = () => {
  return (
    <div className="pb-32 pt-8 px-6 space-y-8 max-w-lg mx-auto h-full overflow-y-auto">
      {/* Profile Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-1 shadow-lg shadow-purple-500/20">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=老王" alt="avatar" className="w-full h-full rounded-full bg-[#0c001c]" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-yellow-500 text-white p-1 rounded-full border-2 border-[#0c001c]">
              <Crown size={12} />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold">老王船长</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-[10px] border border-purple-500/20 font-bold">Lv.3 创作达人</span>
              <span className="text-xs text-gray-500">影响力 2340</span>
            </div>
          </div>
        </div>
        <button className="p-2 glass-panel rounded-full text-gray-400">
          <Settings size={20} />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel p-5 rounded-3xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <PlayCircle size={20} />
            </div>
            <ArrowUpRight size={16} className="text-gray-600" />
          </div>
          <div>
            <p className="text-2xl font-black">12.3w</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">总游玩量</p>
          </div>
        </div>
        <div className="glass-panel p-5 rounded-3xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
              <Share2 size={20} />
            </div>
            <ArrowUpRight size={16} className="text-gray-600" />
          </div>
          <div>
            <p className="text-2xl font-black">456</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">总二创量</p>
          </div>
        </div>
      </div>

      {/* Earnings Summary */}
      <section className="glass-panel rounded-[2rem] overflow-hidden border-purple-500/20 relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet size={80} className="text-purple-400" />
        </div>
        <div className="p-8 space-y-6">
          <div className="flex items-center gap-2 text-gray-400">
            <Gem size={14} className="text-blue-400" />
            <span className="text-xs font-bold uppercase tracking-widest">可提现收益</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black">1,234</span>
            <span className="text-sm text-gray-500 font-medium">钻石</span>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <button className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-sm font-bold shadow-lg shadow-purple-600/20">提现</button>
            <button className="flex-1 py-3 glass-panel rounded-2xl text-sm font-bold">查看明细</button>
          </div>
        </div>
      </section>

      {/* My Works */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-lg font-bold">我的作品</h3>
          <button className="text-xs text-purple-400 font-medium">查看全部</button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {MOCK_GAMES.map((game, i) => (
            <div key={i} className="aspect-square glass-panel rounded-2xl overflow-hidden relative group">
              <img src={game.protein.visuals.background} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="text-white" size={24} />
              </div>
            </div>
          ))}
          <div className="aspect-square glass-panel rounded-2xl border-dashed border-white/10 flex flex-col items-center justify-center gap-2 text-gray-600 cursor-pointer hover:bg-white/5">
             <PlusCircle size={20} />
             <span className="text-[10px] font-bold">新建</span>
          </div>
        </div>
      </section>

      {/* Level / Rewards */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold px-2">作者成长</h3>
        <div className="glass-panel p-6 rounded-3xl bg-gradient-to-br from-white/5 to-transparent">
           <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold">升级到 LV.4</span>
              <span className="text-[10px] text-gray-500">80% 进度</span>
           </div>
           <div className="w-full h-2 bg-white/5 rounded-full mb-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-[80%] bg-gradient-to-r from-purple-600 to-pink-600 rounded-full" />
           </div>
           <div className="space-y-3">
             <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">下级权益预览</p>
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500">
                   <TrendingUp size={16} />
                </div>
                <p className="text-xs text-gray-300">收益分成提升至 45% + 流量扶持</p>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

const PlusCircle = ({ size, className }: { size: number, className?: string }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
);

export default ProfilePage;
