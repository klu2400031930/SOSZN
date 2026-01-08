import { ArrowLeft, Trophy, Award, Star, TrendingUp, Gift, Medal, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import Sidebar from './Sidebar';
export default function GamificationPage({ userData, onBack, onNavigate, onLogout }) {
    const leaderboard = [
        { rank: 1, name: 'Sarah Johnson', points: 3250, level: 'Safety Pro', avatar: '👩' },
        { rank: 2, name: 'Mike Chen', points: 2890, level: 'Safety Pro', avatar: '👨' },
        { rank: 3, name: 'Emma Wilson', points: 2654, level: 'Safety Pro', avatar: '👱‍♀️' },
        { rank: 4, name: 'David Kim', points: 2341, level: 'Smart Traveler', avatar: '👨‍💼' },
        { rank: 5, name: 'Lisa Martinez', points: 2156, level: 'Smart Traveler', avatar: '👩‍💼' },
        { rank: userData.rank, name: userData.name, points: userData.safetyPoints, level: userData.level, avatar: '👤', isYou: true },
    ];
    const badges = [
        { id: 1, name: 'First Steps', icon: '🎯', description: 'Completed profile setup', unlocked: true },
        { id: 2, name: 'Explorer', icon: '🗺️', description: 'Visited 5 places', unlocked: true },
        { id: 3, name: 'Safety Star', icon: '⭐', description: 'Used SOS responsibly', unlocked: true },
        { id: 4, name: 'Community Helper', icon: '🤝', description: 'Reported unsafe areas', unlocked: false },
        { id: 5, name: 'Guardian Angel', icon: '👼', description: 'Helped another user', unlocked: false },
        { id: 6, name: 'Globe Trotter', icon: '🌍', description: 'Visited 10 countries', unlocked: false },
    ];
    const rewards = [
        { id: 1, name: '10% Off Hotel Booking', points: 500, claimed: true, icon: '🏨' },
        { id: 2, name: 'Free Airport Pickup', points: 1000, claimed: false, icon: '✈️' },
        { id: 3, name: 'Premium Watch Strap', points: 1500, claimed: false, icon: '⌚' },
        { id: 4, name: 'Travel Insurance Discount', points: 2000, claimed: false, icon: '🛡️' },
    ];
    return (<div className="min-h-screen bg-gradient-to-br from-slate-50 to-orange-50 flex">
      <Sidebar currentScreen="gamification" onNavigate={onNavigate} onLogout={onLogout}/>

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
          <div className="flex items-center gap-4">
            <Button onClick={onBack} variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5"/>
            </Button>
            <div>
              <h1 className="text-3xl font-black text-gray-900">Rewards & Achievements</h1>
              <p className="text-gray-600">Earn points for staying safe and exploring responsibly</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Your Stats Hero */}
          <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-12 text-white shadow-2xl mb-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white">
                  <Trophy className="w-16 h-16"/>
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h2 className="text-4xl font-black mb-2">{userData.level}</h2>
                <p className="text-white/90 text-xl mb-6">Rank #{userData.rank} globally</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/90">Safety Points</span>
                    <span className="font-bold text-2xl">{userData.safetyPoints}</span>
                  </div>
                  <Progress value={65} className="h-4 bg-white/20"/>
                  <p className="text-sm text-white/80">350 points to Safety Pro level</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <TrendingUp className="w-8 h-8 mx-auto mb-2"/>
                  <p className="text-2xl font-black">+150</p>
                  <p className="text-sm text-white/80">This Week</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Star className="w-8 h-8 mx-auto mb-2"/>
                  <p className="text-2xl font-black">3</p>
                  <p className="text-sm text-white/80">New Badges</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Leaderboard */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Crown className="w-8 h-8 text-yellow-500"/>
                  <h3 className="text-2xl font-bold text-gray-900">Global Leaderboard</h3>
                </div>

                <div className="space-y-3">
                  {leaderboard.map((user, index) => (<div key={index} className={`flex items-center gap-4 p-4 rounded-xl transition-all ${user.isYou
                ? 'bg-gradient-to-r from-teal-100 to-cyan-100 border-2 border-teal-300'
                : 'bg-gray-50 hover:bg-gray-100'}`}>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-xl ${user.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                user.rank === 2 ? 'bg-gray-300 text-gray-700' :
                    user.rank === 3 ? 'bg-orange-400 text-orange-900' :
                        'bg-gray-200 text-gray-600'}`}>
                        {user.rank <= 3 ? (<Medal className="w-6 h-6"/>) : (`#${user.rank}`)}
                      </div>

                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-cyan-400 flex items-center justify-center text-2xl">
                        {user.avatar}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-gray-900">{user.name}</h4>
                          {user.isYou && (<span className="bg-teal-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                              You
                            </span>)}
                        </div>
                        <p className="text-sm text-gray-600">{user.level}</p>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-black text-gray-900">{user.points}</p>
                        <p className="text-xs text-gray-500">points</p>
                      </div>
                    </div>))}
                </div>
              </div>

              {/* Badges */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-8 h-8 text-purple-500"/>
                  <h3 className="text-2xl font-bold text-gray-900">Achievements</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {badges.map((badge) => (<div key={badge.id} className={`rounded-xl p-6 text-center transition-all ${badge.unlocked
                ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-300 hover:scale-105 cursor-pointer'
                : 'bg-gray-100 opacity-50'}`}>
                      <div className="text-5xl mb-3">{badge.icon}</div>
                      <h4 className="font-bold text-gray-900 mb-1">{badge.name}</h4>
                      <p className="text-xs text-gray-600">{badge.description}</p>
                      {badge.unlocked && (<div className="mt-3">
                          <span className="inline-flex items-center gap-1 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                            <Star className="w-3 h-3"/>
                            Unlocked
                          </span>
                        </div>)}
                    </div>))}
                </div>
              </div>
            </div>

            {/* Rewards Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Gift className="w-8 h-8 text-pink-500"/>
                  <h3 className="text-xl font-bold text-gray-900">Rewards</h3>
                </div>

                <div className="space-y-4">
                  {rewards.map((reward) => (<div key={reward.id} className={`rounded-xl p-4 border-2 ${reward.claimed
                ? 'border-gray-200 bg-gray-50'
                : userData.safetyPoints >= reward.points
                    ? 'border-green-300 bg-green-50'
                    : 'border-orange-200 bg-orange-50'}`}>
                      <div className="flex items-start gap-3 mb-3">
                        <div className="text-3xl">{reward.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 text-sm mb-1">{reward.name}</h4>
                          <p className="text-xs text-gray-600">{reward.points} points</p>
                        </div>
                      </div>
                      
                      {reward.claimed ? (<Button size="sm" className="w-full" disabled>
                          Claimed
                        </Button>) : userData.safetyPoints >= reward.points ? (<Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                          Claim Reward
                        </Button>) : (<Button size="sm" className="w-full" variant="outline" disabled>
                          {reward.points - userData.safetyPoints} points needed
                        </Button>)}
                    </div>))}
                </div>
              </div>

              {/* How to Earn */}
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-200">
                <h3 className="font-bold text-gray-900 mb-4">How to Earn Points</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full"></div>
                    <span>Complete profile: +50 pts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full"></div>
                    <span>Visit new places: +25 pts each</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full"></div>
                    <span>Daily check-in: +10 pts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full"></div>
                    <span>Share safety tips: +15 pts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-teal-600 rounded-full"></div>
                    <span>Help others: +30 pts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
