import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchRecommended } from '../redux/matchSlice';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Zap, 
  Users, Award, Code, Palette, Languages, Brain, CheckCircle 
} from 'lucide-react';

const Home = () => {
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const { recommended } = useSelector((state) => state.matches);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchRecommended());
    }
  }, [dispatch, isAuthenticated]);

  return (
    <div className="space-y-16 py-8">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-brand-950 text-white p-8 md:p-16 border border-slate-800 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wide">
            <Sparkles className="w-4 h-4" /> 100% Free Peer-to-Peer Knowledge Platform
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
            {t('heroTitle')}
          </h1>

          <p className="text-base md:text-lg text-slate-300 font-normal leading-relaxed">
            {t('heroSub')}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to={isAuthenticated ? "/explore" : "/register"}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-emerald-400 text-slate-950 font-extrabold text-base shadow-xl shadow-brand-500/30 hover:scale-105 transition-all flex items-center gap-2"
            >
              {t('exploreMatches')} <ArrowRight className="w-5 h-5" />
            </Link>

            {!isAuthenticated && (
              <Link
                to="/login"
                className="px-8 py-4 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-white font-bold text-base transition-all"
              >
                {t('login')}
              </Link>
            )}
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-800/80 text-xs font-medium text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-400" />
              Zero Payment Gateways
            </div>
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-emerald-400" />
              Direct Skill Exchange
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              Verified Certificates
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Popular Skill Categories */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Popular Skill Exchanges</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Browse top requested categories by peers</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Web Development', icon: Code, count: '140+ Peers', color: 'from-blue-500/10 to-indigo-500/10 border-blue-500/30' },
            { title: 'Data Science & AI', icon: Brain, count: '95+ Peers', color: 'from-purple-500/10 to-pink-500/10 border-purple-500/30' },
            { title: 'UI/UX & Figma', icon: Palette, count: '80+ Peers', color: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/30' },
            { title: 'Language Exchange', icon: Languages, count: '210+ Peers', color: 'from-amber-500/10 to-orange-500/10 border-amber-500/30' }
          ].map((cat, i) => (
            <div key={i} className={`p-6 rounded-2xl bg-gradient-to-br ${cat.color} border border-gray-200 dark:border-slate-800 space-y-3 hover:scale-102 transition-transform cursor-pointer`}>
              <cat.icon className="w-8 h-8 text-gray-900 dark:text-white" />
              <h3 className="font-bold text-base text-gray-900 dark:text-white">{cat.title}</h3>
              <span className="inline-block text-xs font-semibold text-gray-500 dark:text-gray-400">{cat.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Peers (if logged in) */}
      {isAuthenticated && recommended.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Top Recommended Matches for You</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Based on your skills to teach and learn</p>
            </div>
            <Link to="/explore" className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommended.map(({ user, matchScore }) => (
              <div key={user._id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700 shadow-md space-y-4 hover:shadow-xl transition">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img src={user.profilePhoto} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white">{user.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{user.occupation}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-600 dark:text-brand-400 font-extrabold text-xs">
                    {matchScore}% Match
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-bold text-gray-700 dark:text-gray-300">Teaches:</span>{' '}
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {user.skillsToTeach?.map(s => s.skillName).join(', ')}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-700 dark:text-gray-300">Wants to Learn:</span>{' '}
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">
                      {user.skillsToLearn?.map(s => s.skillName).join(', ')}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/profile/${user._id}`}
                  className="block w-full text-center py-2.5 rounded-xl bg-gray-100 dark:bg-slate-700 hover:bg-brand-500 hover:text-white text-xs font-bold text-gray-800 dark:text-gray-200 transition"
                >
                  View Profile & Swap
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Platform Features Grid */}
      <section className="bg-white dark:bg-slate-800/60 rounded-3xl p-8 border border-gray-100 dark:border-slate-800 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">How Skill Swap Works</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Collaborative learning built on peer support and mutual growth</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 text-center p-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center mx-auto font-black text-xl">1</div>
            <h3 className="font-bold text-base text-gray-900 dark:text-white">Create Your Profile</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">List the skills you are passionate to teach and the topics you wish to learn.</p>
          </div>

          <div className="space-y-3 text-center p-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mx-auto font-black text-xl">2</div>
            <h3 className="font-bold text-base text-gray-900 dark:text-white">Match & Connect</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">Our smart algorithm matches reciprocal learning partners with high compatibility scores.</p>
          </div>

          <div className="space-y-3 text-center p-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center mx-auto font-black text-xl">3</div>
            <h3 className="font-bold text-base text-gray-900 dark:text-white">Swap Knowledge</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">Conduct live WebRTC video calls, share study notes, earn digital certificates & XP points!</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
