import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/authSlice';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  Compass, Users, MessageSquare, Calendar, LayoutDashboard, 
  Award, BookOpen, Shield, LogOut, Sun, Moon, Globe, Zap, Flame, User as UserIcon 
} from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  const { darkMode, toggleTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform">
              S
            </div>
            <div>
              <span className="font-extrabold text-xl bg-gradient-to-r from-brand-600 to-emerald-400 bg-clip-text text-transparent">
                {t('appName')}
              </span>
              <span className="hidden sm:block text-[10px] text-gray-500 dark:text-gray-400 font-medium tracking-tight">
                {t('tagline')}
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          {isAuthenticated && (
            <div className="hidden lg:flex items-center gap-1">
              <Link to="/explore" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <Compass className="w-4 h-4 text-brand-500" />
                {t('exploreMatches')}
              </Link>

              <Link to="/connections" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <Users className="w-4 h-4 text-blue-500" />
                {t('connected')}
              </Link>

              <Link to="/chat" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <MessageSquare className="w-4 h-4 text-purple-500" />
                {t('realtimeChat')}
              </Link>

              <Link to="/sessions" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <Calendar className="w-4 h-4 text-amber-500" />
                {t('bookSession')}
              </Link>

              <Link to="/dashboard" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <LayoutDashboard className="w-4 h-4 text-emerald-500" />
                {t('myDashboard')}
              </Link>

              <Link to="/forum" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <BookOpen className="w-4 h-4 text-indigo-500" />
                {t('communityForum')}
              </Link>

              <Link to="/leaderboard" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <Award className="w-4 h-4 text-yellow-500" />
                {t('leaderboard')}
              </Link>

              {user?.role === 'admin' && (
                <Link to="/admin" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 transition">
                  <Shield className="w-4 h-4" />
                  {t('adminPanel')}
                </Link>
              )}
            </div>
          )}

          {/* Right Utilities (Language, Theme, User) */}
          <div className="flex items-center gap-3">
            
            {/* Multi-language selector */}
            <div className="relative flex items-center bg-gray-100 dark:bg-slate-800 rounded-lg px-2 py-1 border border-gray-200 dark:border-slate-700">
              <Globe className="w-4 h-4 text-gray-500 dark:text-gray-400 mr-1" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-semibold text-gray-700 dark:text-gray-200 focus:outline-none cursor-pointer"
              >
                <option value="en">English</option>
                <option value="ta">தமிழ்</option>
                <option value="hi">हिंदी</option>
                <option value="es">Español</option>
              </select>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* User Gamification Stats & Profile Menu */}
            {isAuthenticated ? (
              <div className="relative flex items-center gap-2">
                {/* XP & Streak Pills */}
                <div className="hidden sm:flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 px-2.5 py-1 rounded-full text-xs font-bold text-brand-600 dark:text-brand-400">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>{user?.stats?.xp || 150} XP</span>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full text-xs font-bold text-amber-600 dark:text-amber-400">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>{user?.stats?.streak || 1}d</span>
                </div>

                {/* Avatar Button */}
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-1 rounded-full border-2 border-brand-500 hover:scale-105 transition"
                >
                  <img
                    src={user?.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                </button>

                {/* Profile Dropdown */}
                {showProfileMenu && (
                  <div className="absolute right-0 top-12 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 py-2 z-50 animate-in fade-in duration-150">
                    <div className="px-4 py-2 border-b border-gray-100 dark:border-slate-700">
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{user?.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                    </div>

                    <Link
                      to={`/profile/${user?._id}`}
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                    >
                      <UserIcon className="w-4 h-4 text-brand-500" />
                      View Profile
                    </Link>

                    <Link
                      to="/certificates"
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                    >
                      <Award className="w-4 h-4 text-yellow-500" />
                      {t('certificates')}
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      {t('logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-brand-500 transition"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-emerald-500 rounded-lg shadow-md hover:opacity-90 transition"
                >
                  {t('register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
