import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { LayoutDashboard, Award, BookOpen, Clock, Zap, Flame, TrendingUp, Upload, Download, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Dashboard = () => {
  const { t } = useLanguage();
  const { user } = useSelector((state) => state.auth);

  const statsData = [
    { name: 'Mon', teaching: 2, learning: 1 },
    { name: 'Tue', teaching: 1, learning: 3 },
    { name: 'Wed', teaching: 3, learning: 2 },
    { name: 'Thu', teaching: 2, learning: 2 },
    { name: 'Fri', teaching: 4, learning: 1 },
    { name: 'Sat', teaching: 5, learning: 4 },
    { name: 'Sun', teaching: 2, learning: 2 }
  ];

  return (
    <div className="space-y-8 py-6">
      
      {/* Header with Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <LayoutDashboard className="w-7 h-7 text-emerald-500" /> Learning & Teaching Dashboard
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Track your skill swap statistics, upload study notes, download certificates & check progress.
          </p>
        </div>

        {/* Action Quick Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/resources"
            className="px-4 py-2.5 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-brand-500/20 transition"
          >
            <Upload className="w-4 h-4" /> Upload Study PDF / Notes
          </Link>

          <Link
            to="/certificates"
            className="px-4 py-2.5 rounded-xl bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-yellow-500/20 transition"
          >
            <Download className="w-4 h-4" /> Certificates
          </Link>

          <Link
            to="/explore"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md hover:opacity-90 transition"
          >
            <Compass className="w-4 h-4" /> Explore Matches
          </Link>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Teaching Hours</span>
            <Clock className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-gray-900 dark:text-white">{user?.stats?.teachingHours || 18} hrs</div>
          <p className="text-[10px] text-emerald-600 font-semibold">+4 hours this week</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Learning Hours</span>
            <BookOpen className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-black text-gray-900 dark:text-white">{user?.stats?.learningHours || 12} hrs</div>
          <p className="text-[10px] text-blue-600 font-semibold">+3 hours this week</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">XP Points</span>
            <Zap className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-3xl font-black text-gray-900 dark:text-white">{user?.stats?.xp || 450} XP</div>
          <p className="text-[10px] text-amber-600 font-semibold">Level {user?.stats?.level || 3} Scholar</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Daily Streak</span>
            <Flame className="w-5 h-5 text-rose-500" />
          </div>
          <div className="text-3xl font-black text-gray-900 dark:text-white">{user?.stats?.streak || 5} Days</div>
          <p className="text-[10px] text-rose-600 font-semibold">Active learner streak!</p>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-lg space-y-4">
        <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-500" /> Swap Activity This Week
        </h3>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statsData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="name" stroke="#888888" fontSize={12} />
              <YAxis stroke="#888888" fontSize={12} />
              <Tooltip />
              <Bar dataKey="teaching" name="Teaching Hours" fill="#22c55e" radius={[6, 6, 0, 0]} />
              <Bar dataKey="learning" name="Learning Hours" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
