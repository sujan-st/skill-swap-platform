import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { BookOpen, ThumbsUp, MessageSquare, Plus, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ForumPage = () => {
  const { t } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [skillCategory, setSkillCategory] = useState('General');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = () => {
    api.get('/forum')
      .then((res) => {
        setPosts(res.data.posts);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    api.post('/forum', { title, content, skillCategory })
      .then(() => {
        fetchPosts();
        setShowNewPostModal(false);
        setTitle('');
        setContent('');
      })
      .catch((err) => console.error(err));
  };

  const handleUpvote = (id) => {
    api.post(`/forum/${id}/upvote`)
      .then(() => fetchPosts())
      .catch((err) => console.error(err));
  };

  return (
    <div className="space-y-8 py-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-indigo-500" /> Community Q&A Forum
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Ask technical questions, share learning guides, and earn +15 XP for contributing!
          </p>
        </div>

        <button
          onClick={() => setShowNewPostModal(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-brand-500/25 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Ask Question
        </button>
      </div>

      {/* Posts List */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading community discussions...</div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post._id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4">
              
              <div className="flex items-center gap-3">
                <img src={post.author?.profilePhoto} alt={post.author?.name} className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <h4 className="font-bold text-xs text-gray-900 dark:text-white">{post.author?.name}</h4>
                  <span className="text-[10px] text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-base text-gray-900 dark:text-white">{post.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{post.content}</p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-slate-700 text-[10px] font-bold text-gray-600 dark:text-gray-300 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-indigo-500" /> {post.skillCategory}
                </span>

                <div className="flex items-center gap-3 text-xs">
                  <button
                    onClick={() => handleUpvote(post._id)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold hover:bg-brand-500/20"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> {post.upvotes?.length || 0} Upvotes
                  </button>
                  <span className="text-gray-400 flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" /> {post.comments?.length || 0} Answers
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Post Modal */}
      {showNewPostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-2xl space-y-4">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">Ask a Community Question</h3>
            
            <form onSubmit={handleCreatePost} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Question Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-brand-500"
              />

              <textarea
                rows={4}
                required
                placeholder="Describe your question or request in detail..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-brand-500"
              />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="flex-1 py-3 text-xs font-bold rounded-xl bg-gray-100 dark:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-bold rounded-xl bg-brand-500 text-white"
                >
                  Post (+15 XP)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForumPage;
