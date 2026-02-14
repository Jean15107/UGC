
import { GameConfig } from './types';

export const MOCK_GAMES: GameConfig[] = [
  {
    id: 'ferris_wheel_001',
    creatorId: 'admin_1',
    creatorName: '次元设计师',
    stats: { playCount: 45000, remixCount: 890, revenue: 15600, rating: 5.0 },
    dna: {
      coreMechanism: '麦位轮转抽奖',
      roundType: 'continuous',
      winCondition: '随机爆奖',
      winValue: 1,
      interactionType: '摩天轮转动抽奖'
    },
    rna: {
      pointName: '心愿币',
      basePoints: 10,
      critChance: 0.05,
      critMultiplier: 10,
      specialRules: ['rotation_bonus'],
      blindBox: {
        enabled: true,
        name: '奇妙商店',
        threshold: 10,
        rewards: ['稀有座驾', '金币']
      },
      redPacket: {
        enabled: true,
        name: '乐园红包',
        onlineTrigger: 20,
        drops: ['碎片']
      },
      pkMode: {
        enabled: false,
        name: '转轮PK',
        trigger: '手动',
        audienceSupport: true
      }
    },
    protein: {
      themeId: 'ferris_wheel_classic',
      customPrompt: '梦幻紫粉色游乐园摩天轮，夜晚星空，霓虹闪烁',
      name: '奇妙摩天轮',
      description: '游乐园主题语音房。座舱式麦位随转轮缓慢旋转，支持1/10连抽模式，爆出奇妙碎片兑换稀有奖品。',
      seats: [
        { id: 1, x: 50, y: 15, label: '草莓' },
        { id: 2, x: 80, y: 35, label: '奶盖' },
        { id: 3, x: 80, y: 65, label: '猫爪' },
        { id: 4, x: 50, y: 85, label: '汪星' },
        { id: 5, x: 20, y: 65, label: '泡芙' },
        { id: 6, x: 20, y: 35, label: '啵啵' },
        { id: 7, x: 50, y: 50, label: '群主' }
      ],
      seatLayoutType: 'ferris_wheel',
      visuals: {
        background: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&q=80&w=800',
        buttonColor: '#F472B6',
        accentColor: '#DB2777'
      }
    }
  },
  {
    id: '1',
    creatorId: 'user_1',
    creatorName: '老王船长',
    stats: { playCount: 12000, remixCount: 234, revenue: 3200, rating: 4.8 },
    dna: {
      coreMechanism: '回合制对战',
      roundType: 'alternating',
      winCondition: '先得3分胜',
      winValue: 3,
      interactionType: '投票器选择左/右舷'
    },
    rna: {
      pointName: '炮弹数',
      basePoints: 1,
      critChance: 0.2,
      critMultiplier: 2,
      specialRules: ['combo', 'counter', 'tiebreaker'],
      blindBox: {
        enabled: true,
        name: '宝藏箱',
        threshold: 2,
        rewards: ['积分+1', '暴击卡', '复活卡']
      },
      redPacket: {
        enabled: true,
        name: '海盗空投',
        onlineTrigger: 8,
        drops: ['炮弹+1', '护盾']
      },
      pkMode: {
        enabled: true,
        name: '决斗',
        trigger: '积分相同时',
        audienceSupport: true
      }
    },
    protein: {
      themeId: 'pirate_realistic',
      customPrompt: '写实海盗船坞，落日余晖',
      name: '海盗混战',
      description: '经典回合制对战玩法。命中得炮弹，暴击翻倍，攒积分可开宝藏箱。适配语音房实时互动。',
      seats: [
        { id: 1, x: 20, y: 35 }, { id: 2, x: 80, y: 35 },
        { id: 3, x: 20, y: 55 }, { id: 4, x: 80, y: 55 }
      ],
      seatLayoutType: 'grid',
      visuals: {
        background: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=800',
        buttonColor: '#D97706',
        accentColor: '#B45309'
      }
    },
    remixHistory: [
      { id: 'r1', name: '太空海盗（赛博版）', creator: '小张', description: '加入了霓虹灯效' },
      { id: 'r2', name: 'Q版海盗（卡通版）', creator: '小李', description: '萌系风格二创' }
    ]
  }
];

export const CATEGORIES = ['全部', '对战', '休闲', '答题', '闯关'];
