import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Globe, Github, Twitter, Linkedin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white font-bold">
                S
              </div>
              <span className="font-extrabold text-lg text-gray-900 dark:text-white">
                {t('appName')}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t('heroSub')}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-3">Platform</h4>
            <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
              <li><Link to="/explore" className="hover:text-brand-500">{t('exploreMatches')}</Link></li>
              <li><Link to="/forum" className="hover:text-brand-500">{t('communityForum')}</Link></li>
              <li><Link to="/leaderboard" className="hover:text-brand-500">{t('leaderboard')}</Link></li>
              <li><Link to="/resources" className="hover:text-brand-500">{t('resources')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-3">Support</h4>
            <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
              <li><Link to="/help" className="hover:text-brand-500">Help Center & FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-brand-500">Contact Support</Link></li>
              <li><Link to="/privacy" className="hover:text-brand-500">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-500">Terms of Exchange</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-3">Connect</h4>
            <div className="flex gap-3 text-gray-500 dark:text-gray-400">
              <a href="#" className="hover:text-brand-500 p-2 bg-gray-100 dark:bg-slate-800 rounded-lg"><Github className="w-4 h-4" /></a>
              <a href="#" className="hover:text-brand-500 p-2 bg-gray-100 dark:bg-slate-800 rounded-lg"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-brand-500 p-2 bg-gray-100 dark:bg-slate-800 rounded-lg"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-800 text-center text-xs text-gray-500 dark:text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Skill Swap Platform. Built with <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-current" /> for free knowledge exchange.</p>
          <p className="font-semibold text-brand-600 dark:text-brand-400">Learn by Teaching, Teach by Learning</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
