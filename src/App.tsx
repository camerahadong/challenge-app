import React, { useState } from 'react';
import { Users, Zap, Clock, ChevronLeft, Trophy, CheckCircle2, Info, Gift, MapPin, ShieldCheck, Tag, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Difficulty = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';
type Status = 'ongoing' | 'upcoming' | 'completed';

interface Challenge {
  id: string;
  title: string;
  description: string;
  banner: string;
  difficulty: Difficulty;
  target: number;
  current: number;
  unit: string;
  participants: number;
  xp: number;
  daysLeft: number;
  status: Status;
  startDate: string;
  endDate: string;
  isRegistered?: boolean;
  rules?: string[];
  rewards?: string[];
  sponsor?: string;
  location?: string;
  tags?: string[];
}

const CHALLENGES: Challenge[] = [
  {
    id: '1',
    title: 'Chạy mỗi ngày trong 30 ngày liên tiếp',
    description: 'Duy trì thói quen chạy bộ không ngắt quãng.',
    banner: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Khó',
    target: 30,
    current: 20,
    unit: 'ngày',
    participants: 1284,
    xp: 800,
    daysLeft: 10,
    status: 'ongoing',
    startDate: '01/04/2026',
    endDate: '30/04/2026',
    rules: [
      'Chạy tối thiểu 1km mỗi ngày',
      'Đồng bộ dữ liệu trước 23:59 mỗi ngày',
      'Không chấp nhận chạy trên máy (treadmill)'
    ],
    rewards: [
      'Huy hiệu "Chiến binh 30 ngày"',
      'Voucher giảm 20% tại cửa hàng thể thao',
      '+800 XP vào tài khoản'
    ],
    sponsor: 'Nike Running',
    location: 'Bất kỳ đâu',
    tags: ['Thói quen', 'Bền bỉ']
  },
  {
    id: '2',
    title: 'Tích lũy 100km tháng 4',
    description: 'Chạy tổng cộng 100km trong tháng này.',
    banner: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Trung bình',
    target: 100,
    current: 67.5,
    unit: 'km',
    participants: 3450,
    xp: 500,
    daysLeft: 2,
    status: 'ongoing',
    startDate: '01/04/2026',
    endDate: '30/04/2026',
    rules: [
      'Pace hợp lệ: 4:00 - 15:00 min/km',
      'Chỉ tính các hoạt động đi bộ và chạy bộ'
    ],
    rewards: [
      'Huy hiệu "100km Tháng 4"',
      '+500 XP'
    ],
    sponsor: 'Garmin Vietnam',
    location: 'Bất kỳ đâu',
    tags: ['Tích lũy', 'Tháng 4']
  },
  {
    id: '3',
    title: 'Chạy sáng 10 buổi',
    description: 'Hoàn thành 10 buổi chạy trước 8h sáng.',
    banner: 'https://images.unsplash.com/photo-1502224562085-639556652f33?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Dễ',
    target: 10,
    current: 10,
    unit: 'buổi',
    participants: 890,
    xp: 300,
    daysLeft: 0,
    status: 'completed',
    startDate: '01/03/2026',
    endDate: '31/03/2026',
    rules: [
      'Bắt đầu chạy trong khoảng 4:00 AM - 8:00 AM',
      'Mỗi buổi chạy tối thiểu 3km'
    ],
    rewards: [
      'Huy hiệu "Early Bird"',
      '+300 XP'
    ],
    tags: ['Buổi sáng', 'Sức khỏe']
  },
  {
    id: '4',
    title: 'Single Run 21km',
    description: 'Hoàn thành cự ly Half Marathon trong 1 lần chạy.',
    banner: 'https://images.unsplash.com/photo-1530143311094-34d807799e8f?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Rất khó',
    target: 21,
    current: 0,
    unit: 'km',
    participants: 500,
    xp: 1500,
    daysLeft: 15,
    status: 'upcoming',
    startDate: '15/04/2026',
    endDate: '16/04/2026',
    isRegistered: false,
    rules: [
      'Hoàn thành 21.1km trong một lần chạy duy nhất',
      'Pace trung bình không vượt quá 10:00 min/km'
    ],
    rewards: [
      'Huy hiệu "Half Marathon Finisher"',
      'Áo thun phiên bản giới hạn (cho 100 người đầu tiên)',
      '+1500 XP'
    ],
    sponsor: 'Adidas',
    location: 'Hồ Tây, Hà Nội',
    tags: ['Half Marathon', 'Thử thách cực đại']
  }
];

const LEADERBOARD = [
  { id: '1', rank: 1, name: 'Nguyễn Văn A', club: 'Hanoi Runners', value: '120.5 km', isCurrentUser: false },
  { id: '2', rank: 2, name: 'Trần Thị B', club: 'Saigon Track', value: '115.0 km', isCurrentUser: false },
  { id: '3', rank: 3, name: 'Lê Hoàng C', club: 'Da Nang Run', value: '102.3 km', isCurrentUser: false },
  { id: '4', rank: 4, name: 'Phạm Minh D', club: 'Solo', value: '98.2 km', isCurrentUser: true },
  { id: '5', rank: 5, name: 'Vũ Đức E', club: 'Weekend Warriors', value: '95.1 km', isCurrentUser: false },
];

function ChallengeCard({ challenge, onClick }: { challenge: Challenge, onClick: () => void }) {
  const progressPercent = Math.min(100, Math.round((challenge.current / challenge.target) * 100));
  const isCompleted = challenge.status === 'completed';

  const diffColors = {
    'Dễ': 'bg-green-100 text-green-800',
    'Trung bình': 'bg-yellow-100 text-yellow-800',
    'Khó': 'bg-orange-100 text-orange-800',
    'Rất khó': 'bg-red-100 text-red-800',
  };

  return (
    <div onClick={onClick} className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow border border-gray-100 flex h-24">
      <div className="w-36 relative shrink-0">
        <img src={challenge.banner} alt={challenge.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute top-1.5 left-1.5">
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md whitespace-nowrap shadow-sm ${diffColors[challenge.difficulty]}`}>
            {challenge.difficulty}
          </span>
        </div>
      </div>
      <div className="p-2.5 flex-1 min-w-0 flex flex-col justify-between">
        <h3 className="font-bold text-gray-900 text-sm leading-tight line-clamp-2">{challenge.title}</h3>
        
        <div className="mt-auto mb-1.5">
          <div className="flex justify-between items-center mb-1 text-[10px] font-medium">
            <span className="text-gray-600">{challenge.current}/{challenge.target} {challenge.unit}</span>
            <span className={isCompleted ? 'text-green-600' : 'text-orange-600'}>{progressPercent}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${isCompleted ? 'bg-green-500' : ''}`} 
              style={{ 
                width: `${progressPercent}%`,
                background: isCompleted ? undefined : 'linear-gradient(135deg, rgb(255, 215, 0), rgb(255, 165, 0))'
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-gray-500">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-0.5 text-orange-500 font-medium"><Zap size={12} /> {challenge.xp}</span>
            <span className="flex items-center gap-0.5"><Users size={12} /> {challenge.participants > 1000 ? (challenge.participants/1000).toFixed(1)+'k' : challenge.participants}</span>
          </div>
          <div className="flex items-center gap-0.5">
            {isCompleted ? (
              <span className="text-green-600 font-medium flex items-center gap-0.5"><CheckCircle2 size={12} /> Xong</span>
            ) : (
              <><Clock size={12} /> {challenge.daysLeft} ngày</>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChallengeList({ challenges, onSelect }: { challenges: Challenge[], onSelect: (c: Challenge) => void }) {
  const [activeTab, setActiveTab] = useState<Status>('ongoing');
  const [searchQuery, setSearchQuery] = useState('');
  
  const filtered = challenges.filter(c => 
    c.status === activeTab && 
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const ongoingCount = challenges.filter(c => c.status === 'ongoing').length;
  const completedCount = challenges.filter(c => c.status === 'completed').length;

  return (
    <div className="p-4 pb-20">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold text-gray-900">Thử thách</h1>
        <div className="bg-orange-100 text-orange-600 px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1 shadow-sm">
          <span>⚡</span> 2,450 XP
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-white p-3 rounded-xl shadow-sm border-t-4 border-t-blue-500 text-center flex flex-col justify-center">
          <div className="text-2xl font-black text-gray-800 leading-none">{ongoingCount}</div>
          <div className="text-[10px] text-gray-500 mt-1.5 font-medium uppercase tracking-wide">Đang tham gia</div>
        </div>
        <div className="bg-white p-3 rounded-xl shadow-sm border-t-4 border-t-green-500 text-center flex flex-col justify-center">
          <div className="text-2xl font-black text-gray-800 leading-none">{completedCount}</div>
          <div className="text-[10px] text-gray-500 mt-1.5 font-medium uppercase tracking-wide">Đã hoàn thành</div>
        </div>
        <div className="bg-white p-3 rounded-xl shadow-sm border-t-4 border-t-yellow-500 text-center flex flex-col justify-center">
          <div className="text-2xl font-black text-gray-800 leading-none">12</div>
          <div className="text-[10px] text-gray-500 mt-1.5 font-medium uppercase tracking-wide">Huy hiệu</div>
        </div>
      </div>

      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={16} className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Tìm kiếm thử thách..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all shadow-sm"
        />
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
        {(['ongoing', 'upcoming', 'completed'] as Status[]).map(tab => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                isActive 
                  ? 'text-white shadow-md' 
                  : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'
              }`}
              style={isActive ? { background: 'linear-gradient(135deg, rgb(255, 215, 0), rgb(255, 165, 0))' } : {}}
            >
              <span>
                {tab === 'ongoing' && 'Đang diễn ra'}
                {tab === 'upcoming' && 'Sắp tới'}
                {tab === 'completed' && 'Đã hoàn thành'}
              </span>
              {tab === 'ongoing' && ongoingCount > 0 && (
                <span className={`flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {ongoingCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.map(c => (
          <ChallengeCard key={c.id} challenge={c} onClick={() => onSelect(c)} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center text-gray-500 py-10 bg-white rounded-xl border border-dashed border-gray-200 text-sm">
            Không tìm thấy thử thách nào.
          </div>
        )}
      </div>
    </div>
  );
}

function ChallengeDetail({ challenge, onBack, onRegister }: { challenge: Challenge, onBack: () => void, onRegister: (id: string) => void }) {
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const progressPercent = Math.min(100, Math.round((challenge.current / challenge.target) * 100));
  const isCompleted = challenge.status === 'completed';

  const diffColors = {
    'Dễ': 'bg-green-100 text-green-800',
    'Trung bình': 'bg-yellow-100 text-yellow-800',
    'Khó': 'bg-orange-100 text-orange-800',
    'Rất khó': 'bg-red-100 text-red-800',
  };

  return (
    <div className="flex flex-col min-h-full pb-6 bg-gray-50">
      <div className="relative w-full h-56 shrink-0">
        <img src={challenge.banner} alt={challenge.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
        
        <button onClick={onBack} className="absolute top-4 left-3 flex items-center text-white font-bold bg-black/30 hover:bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-md transition-colors text-sm z-10">
          <ChevronLeft size={18} className="mr-0.5" /> Quay lại
        </button>

        <div className="absolute bottom-0 left-0 w-full p-4 text-left">
          <div className="flex flex-wrap gap-1.5 text-[9px] font-bold mb-2.5">
            <span className={`px-2 py-0.5 rounded-full ${diffColors[challenge.difficulty]}`}>
              {challenge.difficulty}
            </span>
            <span className="bg-white/20 text-white backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-1">
              <Clock size={10} /> {challenge.startDate} - {challenge.endDate}
            </span>
            {challenge.location && (
              <span className="bg-blue-500/40 text-blue-50 backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-1">
                <MapPin size={10} /> {challenge.location}
              </span>
            )}
          </div>
          <h2 className="text-2xl font-black text-white mb-1.5 leading-tight drop-shadow-md">{challenge.title}</h2>
          <p className="text-xs text-gray-200 line-clamp-2 drop-shadow-sm">{challenge.description}</p>
        </div>
      </div>

      <div className="px-3 mt-3 mb-2">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex-1 pr-4">
            <h3 className="font-bold text-gray-900 text-sm mb-1">Tiến độ của bạn</h3>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Bạn đã đạt <strong className="text-gray-800">{challenge.current}</strong> / <strong className="text-gray-800">{challenge.target} {challenge.unit}</strong>.
              {isCompleted ? ' Tuyệt vời!' : ' Hãy tiếp tục cố gắng nhé!'}
            </p>
          </div>
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgb(255, 215, 0)" />
                  <stop offset="100%" stopColor="rgb(255, 165, 0)" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="45" fill="none" stroke="#f3f4f6" strokeWidth="8" />
              <motion.circle 
                cx="50" cy="50" r="45" fill="none" 
                stroke={isCompleted ? "#22c55e" : "url(#progressGradient)"} 
                strokeWidth="8" 
                strokeLinecap="round"
                strokeDasharray="282.7"
                initial={{ strokeDashoffset: 282.7 }}
                animate={{ strokeDashoffset: 282.7 - (282.7 * progressPercent) / 100 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-black text-gray-800 tracking-tighter">{progressPercent}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-3 grid grid-cols-3 gap-2 mb-2">
        <div className="bg-white rounded-lg p-2 flex flex-col items-center text-center shadow-sm">
          <Users size={14} className="text-gray-400 mb-0.5" />
          <span className="text-sm font-black text-gray-800">{challenge.participants.toLocaleString()}</span>
          <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">Tham gia</span>
        </div>
        <div className="bg-white rounded-lg p-2 flex flex-col items-center text-center shadow-sm">
          <Clock size={14} className="text-gray-400 mb-0.5" />
          <span className="text-sm font-black text-gray-800">{isCompleted ? 0 : challenge.daysLeft}</span>
          <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">Ngày còn</span>
        </div>
        <div className="bg-white rounded-lg p-2 flex flex-col items-center text-center shadow-sm">
          <Zap size={14} className="text-yellow-500 mb-0.5" />
          <span className="text-sm font-black text-gray-800">+{challenge.xp}</span>
          <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">XP Thưởng</span>
        </div>
      </div>

      <div className="px-3 mb-2 space-y-2">
        {challenge.sponsor && (
          <div className="bg-white rounded-lg p-2.5 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-blue-500" />
              <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Tài trợ bởi</span>
            </div>
            <span className="text-xs font-black text-gray-900">{challenge.sponsor}</span>
          </div>
        )}

        {challenge.rules && challenge.rules.length > 0 && (
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <h3 className="text-[11px] font-bold text-gray-800 mb-1.5 flex items-center gap-1.5">
              <Info size={12} className="text-blue-500" /> Điều kiện hoàn thành
            </h3>
            <ul className="text-[10px] text-gray-600 space-y-1">
              {challenge.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                  <span className="text-gray-300 mt-0.5 text-[8px]">●</span> 
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {challenge.rewards && challenge.rewards.length > 0 && (
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <h3 className="text-[11px] font-bold text-gray-800 mb-1.5 flex items-center gap-1.5">
              <Gift size={12} className="text-orange-500" /> Phần thưởng
            </h3>
            <ul className="text-[10px] text-gray-600 space-y-1">
              {challenge.rewards.map((reward, idx) => (
                <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                  <span className="text-orange-400 mt-0.5 text-[8px]">★</span> 
                  <span>{reward}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {challenge.tags && challenge.tags.length > 0 && (
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <h3 className="text-[11px] font-bold text-gray-800 mb-2 flex items-center gap-1.5">
              <Tag size={12} className="text-gray-400" /> Thẻ (Tags)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {challenge.tags.map((tag, idx) => (
                <span key={idx} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[9px] font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-3 mb-2">
        <button 
          onClick={() => setShowLeaderboard(!showLeaderboard)}
          className="w-full bg-white rounded-lg p-3 flex items-center justify-between shadow-sm hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-2 font-bold text-gray-800 text-sm">
            <Trophy size={16} className="text-yellow-500" /> Bảng xếp hạng
          </div>
          <ChevronLeft size={16} className={`text-gray-400 transition-transform duration-300 ${showLeaderboard ? '-rotate-90' : 'rotate-180'}`} />
        </button>

        <AnimatePresence>
          {showLeaderboard && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }} 
              animate={{ height: 'auto', opacity: 1 }} 
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white border-t border-gray-100 rounded-b-lg px-3 py-1.5 shadow-sm">
                {LEADERBOARD.map((user) => (
                  <div key={user.id} className={`flex items-center gap-2.5 py-2 border-b border-gray-50 last:border-0 ${user.isCurrentUser ? 'bg-orange-50/50 -mx-3 px-3 border-y border-orange-100' : ''}`}>
                    <div className="w-6 text-center font-bold text-sm">
                      {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : user.rank === 3 ? '🥉' : <span className="text-gray-400 text-xs">#{user.rank}</span>}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0">
                      {user.name.split(' ').pop()?.[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`font-bold text-xs truncate ${user.isCurrentUser ? 'text-orange-700' : 'text-gray-900'}`}>{user.name} {user.isCurrentUser && '(Bạn)'}</div>
                      <div className="text-[9px] text-gray-500 truncate">{user.club}</div>
                    </div>
                    <div className="font-bold text-xs text-gray-900">{user.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-3 mt-auto pt-2">
        {isCompleted ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center shadow-sm">
            <div className="text-xl mb-0.5">🎉</div>
            <div className="font-black text-green-800 text-sm mb-0.5">Chúc mừng! Bạn đã hoàn thành</div>
            <div className="text-[10px] text-green-600 font-bold">+{challenge.xp} XP đã được cộng</div>
          </div>
        ) : challenge.status === 'upcoming' ? (
          challenge.isRegistered ? (
            <button disabled className="w-full bg-green-500 text-white font-bold py-2.5 rounded-xl shadow-sm flex items-center justify-center gap-1.5 text-sm">
              <CheckCircle2 size={16} /> Đã đăng ký
            </button>
          ) : (
            <button 
              onClick={() => onRegister(challenge.id)} 
              className="w-full text-white font-bold py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] text-sm"
              style={{ background: 'linear-gradient(135deg, rgb(255, 215, 0), rgb(255, 165, 0))' }}
            >
              Tham gia thử thách
            </button>
          )
        ) : (
          <button disabled className="w-full bg-gray-100 text-gray-500 font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 text-sm border border-gray-200">
            Đang tiến hành
          </button>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [challenges, setChallenges] = useState(CHALLENGES);

  const handleSelect = (c: Challenge) => {
    setSelectedChallenge(c);
    setView('detail');
  };

  const handleBack = () => {
    setView('list');
    setTimeout(() => setSelectedChallenge(null), 300); // Wait for animation
  };

  const handleRegister = (id: string) => {
    setChallenges(prev => prev.map(c => c.id === id ? { ...c, isRegistered: true } : c));
    if (selectedChallenge?.id === id) {
      setSelectedChallenge({ ...selectedChallenge, isRegistered: true });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex justify-center">
      <div className="w-full max-w-md bg-gray-50 shadow-2xl relative overflow-hidden flex flex-col h-screen">
        <AnimatePresence mode="wait">
          {view === 'list' ? (
            <motion.div 
              key="list" 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: -20 }} 
              transition={{ duration: 0.2 }}
              className="h-full overflow-y-auto"
            >
              <ChallengeList challenges={challenges} onSelect={handleSelect} />
            </motion.div>
          ) : (
            <motion.div 
              key="detail" 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: 20 }} 
              transition={{ duration: 0.2 }}
              className="h-full overflow-y-auto bg-white absolute inset-0 z-20"
            >
              {selectedChallenge && <ChallengeDetail challenge={selectedChallenge} onBack={handleBack} onRegister={handleRegister} />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
