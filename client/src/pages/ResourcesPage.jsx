import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { FileText, Download, Upload, Search, Plus, X, Sparkles, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSelector } from 'react-redux';

const ResourcesPage = () => {
  const { t } = useLanguage();
  const { user } = useSelector((state) => state.auth);
  
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Upload Form State
  const [title, setTitle] = useState('');
  const [skillName, setSkillName] = useState('React.js');
  const [description, setDescription] = useState('');
  const [fileType, setFileType] = useState('pdf');
  const [selectedFile, setSelectedFile] = useState(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchResources();
  }, [search]);

  const fetchResources = () => {
    api.get(`/resources?search=${search}`)
      .then((res) => {
        setResources(res.data.resources);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('skillName', skillName);
      formData.append('description', description);
      formData.append('fileType', fileType);

      if (selectedFile) {
        formData.append('file', selectedFile);
      } else if (externalUrl) {
        formData.append('fileUrl', externalUrl);
      }

      await api.post('/resources', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setUploading(false);
      setIsUploadModalOpen(false);
      setTitle('');
      setDescription('');
      setSelectedFile(null);
      setExternalUrl('');
      fetchResources();
    } catch (err) {
      console.error(err);
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-emerald-500" /> Peer Study Resources & Notes
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Upload & download free community study guides, PDF cheat sheets, and course notes.
          </p>
        </div>

        {/* Upload Button */}
        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 hover:opacity-90 transition"
        >
          <Upload className="w-4 h-4" /> Upload PDF / Study Notes
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
        <input
          type="text"
          placeholder="Search study resources by title or topic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
        />
      </div>

      {/* Resource Cards */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading resources...</div>
      ) : resources.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-3">
          <p className="text-gray-500 dark:text-gray-400 text-sm">No resources found.</p>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold"
          >
            Upload First Study Note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map((res) => (
            <div key={res._id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4 hover:border-brand-500/40 transition">
              
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs uppercase">
                    {res.fileType || 'PDF'}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white">{res.title}</h4>
                    <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold">{res.skillName}</span>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-gray-400">{res.fileSize}</span>
              </div>

              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{res.description}</p>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-slate-700/50">
                <div className="flex items-center gap-2">
                  <img src={res.uploadedBy?.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'} alt="" className="w-5 h-5 rounded-full object-cover" />
                  <span className="text-[10px] text-gray-400">By {res.uploadedBy?.name || 'Mentor'}</span>
                </div>

                <a
                  href={res.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition"
                >
                  <Download className="w-3.5 h-3.5" /> Download Resource
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-700">
              <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-emerald-500" /> Upload Study Material / Note
              </h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Resource Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. React 18 Architecture Cheat Sheet"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Skill Topic</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. React.js, Python, Tamil"
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">File Format</label>
                  <select
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  >
                    <option value="pdf">PDF Document</option>
                    <option value="note">Text Note</option>
                    <option value="doc">Word / Doc</option>
                    <option value="code">Code Snippet</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Select PDF or File from Computer</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.png,.jpg,.txt"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-gray-300 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Or Document / Drive Link (Optional)</label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/... or https://..."
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Description / Key Notes</label>
                <textarea
                  rows={3}
                  placeholder="Provide a quick summary of what this guide covers..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="flex-1 py-3 text-xs font-bold rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 py-3 text-xs font-bold rounded-xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white shadow-md hover:opacity-90"
                >
                  {uploading ? 'Uploading...' : 'Publish Resource'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourcesPage;
