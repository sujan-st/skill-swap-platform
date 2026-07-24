import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMatches } from '../redux/matchSlice';
import { sendConnectionRequest } from '../redux/connectionSlice';
import { Link } from 'react-router-dom';
import { Search, Filter, Sparkles, MapPin, Globe, Award, CheckCircle, UserPlus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ExploreMatches = () => {
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const { matches, loading } = useSelector((state) => state.matches);

  const [searchSkill, setSearchSkill] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [minScore, setMinScore] = useState(30);

  const [requestSentUserIds, setRequestSentUserIds] = useState([]);

  useEffect(() => {
    dispatch(fetchMatches({
      skill: searchSkill,
      language: selectedLanguage,
      level: selectedLevel,
      minScore
    }));
  }, [dispatch, searchSkill, selectedLanguage, selectedLevel, minScore]);

  const handleConnect = (recipientId, skillToTeach, skillToLearn) => {
    dispatch(sendConnectionRequest({
      recipientId,
      skillToTeach: skillToTeach || 'General Skill Swap',
      skillToLearn: skillToLearn || 'General Skill Swap',
      message: 'Hi! Let us connect and swap skills on Skill Swap Platform.'
    }));
    setRequestSentUserIds([...requestSentUserIds, recipientId]);
  };

  return (
    <div className="space-y-8 py-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-brand-500" /> Explore Skill Exchange Matches
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Find peers who want to learn what you teach and teach what you want to learn!
          </p>
        </div>
      </div>

      {/* Advanced Filter Bar */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Skill Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search skill (e.g. React, Python, Tamil, Figma)..."
              value={searchSkill}
              onChange={(e) => setSearchSkill(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>

          {/* Language Filter */}
          <div>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="">All Spoken Languages</option>
              <option value="English">English</option>
              <option value="Tamil">Tamil</option>
              <option value="Hindi">Hindi</option>
              <option value="Spanish">Spanish</option>
            </select>
          </div>

          {/* Experience Level */}
          <div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="">All Experience Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
          </div>

          {/* Min Score Slider */}
          <div className="flex flex-col justify-center">
            <div className="flex justify-between text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
              <span>Min Match Score:</span>
              <span className="text-brand-500">{minScore}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="90"
              value={minScore}
              onChange={(e) => setMinScore(e.target.value)}
              className="w-full accent-brand-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Match Cards List */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Calculating peer compatibility scores...</div>
      ) : matches.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-3">
          <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">No matches found for your filter criteria.</p>
          <button
            onClick={() => { setSearchSkill(''); setSelectedLanguage(''); setSelectedLevel(''); setMinScore(20); }}
            className="px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map(({ user, matchScore }) => {
            const isSent = requestSentUserIds.includes(user._id);

            return (
              <div
                key={user._id}
                className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700/80 shadow-lg flex flex-col justify-between space-y-4 hover:border-brand-500/50 transition-all group"
              >
                <div className="space-y-4">
                  
                  {/* Top Profile Bar */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={user.profilePhoto}
                          alt={user.name}
                          className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-500/20"
                        />
                        {user.isVerified && (
                          <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-100 absolute -bottom-1 -right-1" />
                        )}
                      </div>
                      <div>
                        <Link to={`/profile/${user._id}`} className="font-bold text-base text-gray-900 dark:text-white hover:text-brand-500">
                          {user.name}
                        </Link>
                        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {user.country || 'India'} • {user.occupation || 'Peer Learner'}
                        </p>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className="flex flex-col items-end">
                      <span className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white font-extrabold text-xs shadow-md">
                        {matchScore}% Match
                      </span>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="space-y-2 text-xs bg-gray-50 dark:bg-slate-900/60 p-3 rounded-2xl border border-gray-100 dark:border-slate-700/50">
                    <div>
                      <span className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Teaches:</span>
                      <div className="flex flex-wrap gap-1">
                        {user.skillsToTeach?.map((s, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                            {s.skillName} ({s.level})
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Wants to Learn:</span>
                      <div className="flex flex-wrap gap-1">
                        {user.skillsToLearn?.map((s, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/20">
                            {s.skillName}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Link
                    to={`/profile/${user._id}`}
                    className="flex-1 text-center py-2.5 rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 text-xs font-bold hover:bg-gray-200 transition"
                  >
                    View Profile
                  </Link>

                  <button
                    disabled={isSent}
                    onClick={() => handleConnect(user._id, user.skillsToTeach[0]?.skillName, user.skillsToLearn[0]?.skillName)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                      isSent
                        ? 'bg-emerald-500/20 text-emerald-600 border border-emerald-500/30'
                        : 'bg-gradient-to-r from-brand-600 to-emerald-500 text-white shadow-md shadow-brand-500/20 hover:opacity-90'
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    {isSent ? 'Request Sent' : 'Connect & Swap'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExploreMatches;
