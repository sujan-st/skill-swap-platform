import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchConnections, acceptConnection } from '../redux/connectionSlice';
import { Link } from 'react-router-dom';
import { Users, UserCheck, MessageSquare, Check, X, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Connections = () => {
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const { connections, loading } = useSelector((state) => state.connections);
  const { user: currentUser } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchConnections());
  }, [dispatch]);

  const handleAccept = (connectionId) => {
    dispatch(acceptConnection(connectionId));
  };

  const pendingRequests = connections.filter(c => c.status === 'pending' && c.recipient?._id === currentUser?._id);
  const activeConnections = connections.filter(c => c.status === 'accepted');

  return (
    <div className="space-y-8 py-6">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <Users className="w-7 h-7 text-blue-500" /> Connected Skill Swappers
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Manage your peer connections, pending exchange requests, and direct chat channels.
        </p>
      </div>

      {/* Pending Requests Section */}
      {pendingRequests.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 animate-ping" />
            Pending Swap Requests ({pendingRequests.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingRequests.map((req) => (
              <div key={req._id} className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={req.requester?.profilePhoto} alt={req.requester?.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white">{req.requester?.name}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Wants to swap <span className="font-bold text-brand-600 dark:text-brand-400">{req.skillToTeach}</span> for <span className="font-bold text-blue-600 dark:text-blue-400">{req.skillToLearn}</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleAccept(req._id)}
                    className="p-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition"
                    title="Accept"
                  >
                    <Check className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Connected Peers Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-emerald-500" /> Connected Peers ({activeConnections.length})
        </h2>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading your connections...</div>
        ) : activeConnections.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-3">
            <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">No connected peers yet.</p>
            <Link to="/explore" className="inline-block px-5 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-bold shadow-md">
              Explore & Connect with Peers
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeConnections.map((conn) => {
              const peer = conn.requester?._id === currentUser?._id ? conn.recipient : conn.requester;

              return (
                <div key={conn._id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4">
                  <div className="flex items-center gap-3">
                    <img src={peer?.profilePhoto} alt={peer?.name} className="w-14 h-14 rounded-2xl object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white">{peer?.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{peer?.occupation || 'Peer Swapper'}</p>
                      <span className="inline-block px-2 py-0.5 mt-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                        Connected Partner
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      to={`/chat?user=${peer?._id}`}
                      className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <MessageSquare className="w-4 h-4" /> Start Chat
                    </Link>

                    <Link
                      to={`/profile/${peer?._id}`}
                      className="py-2.5 px-4 rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 text-xs font-bold hover:bg-gray-200"
                    >
                      Profile
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Connections;
