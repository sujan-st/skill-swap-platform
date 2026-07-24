import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Award, Zap, Flame, Crown, Trophy, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Leaderboard = () => {
  const { t } = useLanguage();
  const [leaderboardUsers, setLeaderboardUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/matches?minScore=0')
      .then((res) => {
        const users = res.data.matches.map(m => m.user);
        users.sort((a, b) => (b.stats?.xp || 0) - (a.stats?.xp || 0));
        setLeaderboardUsers(users);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8 py-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-600 dark:text-yellow-400 text-xs font-bold uppercase tracking-wider">
          <Trophy className="w-4 h-4" /> Global Gamification Leaderboard
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
          Top Skill Swap Champions
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Earn XP by teaching sessions, answering forum questions, maintaining streaks & collecting peer reviews!
        </p>
      </div>

      {/* Leaderboard Table */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Calculating global XP rankings...</div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-xl overflow-hidden">
          <div className="divide-y divide-gray-100 dark:divide-slate-700">
            {leaderboardUsers.map((user, index) => (
              <div key={user._id} className="p-4 sm:p-6 flex items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition">
                
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 flex items-center justify-center font-black text-sm text-gray-500">
                    {index === 0 ? <Crown className="w-6 h-6 text-yellow-500 fill-current" /> :
                     index === 1 ? <Crown className="w-6 h-6 text-slate-400 fill-current" /> :
                     index === 2 ? <Crown className="w-6 h-6 text-amber-700 fill-current" /> :
                     `#${index + 1}`}
                  </div>

                  <img src={user.profilePhoto} alt={user.name} className="w-12 h-12 rounded-2xl object-cover" />

                  <div>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white">{user.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{user.occupation || 'Peer Learner'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-bold">
                  <div className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-xl">
                    <Zap className="w-4 h-4 fill-current" />
                    <span>{user.stats?.xp || 150} XP</span>
                  </div>

                  <div className="hidden sm:flex items-center gap-1 text-rose-500 bg-rose-500/10 px-3 py-1.5 rounded-xl">
                    <Flame className="w-4 h-4 fill-current" />
                    <span>{user.stats?.streak || 1}d Streak</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
