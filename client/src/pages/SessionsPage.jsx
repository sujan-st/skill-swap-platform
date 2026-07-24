import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSessions } from '../redux/sessionSlice';
import api from '../api/axios';
import VideoCallModal from '../components/calls/VideoCallModal';
import { Calendar, Clock, Video, CheckCircle, ExternalLink, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SessionsPage = () => {
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const { sessions, loading } = useSelector((state) => state.sessions);
  const { user: currentUser } = useSelector((state) => state.auth);

  const [activeCallSession, setActiveCallSession] = useState(null);

  useEffect(() => {
    dispatch(fetchSessions());
  }, [dispatch]);

  const handleMarkCompleted = (sessionId) => {
    api.put(`/sessions/${sessionId}/status`, { status: 'completed' })
      .then(() => {
        dispatch(fetchSessions());
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="space-y-8 py-6">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <Calendar className="w-7 h-7 text-amber-500" /> Scheduled Skill Swap Sessions
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Track upcoming learning/teaching sessions, launch Google Meet/WebRTC calls, and earn XP points upon completion.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading scheduled sessions...</div>
      ) : sessions.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-3">
          <p className="text-gray-500 dark:text-gray-400 text-sm">No scheduled sessions found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sessions.map((sess) => {
            const isMentor = sess.mentor?._id === currentUser?._id;
            const peer = isMentor ? sess.student : sess.mentor;

            return (
              <div key={sess._id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-lg space-y-4">
                
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img src={peer?.profilePhoto} alt={peer?.name} className="w-12 h-12 rounded-2xl object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white">{sess.topic}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {isMentor ? 'Teaching' : 'Learning'} <span className="font-bold text-brand-500">{sess.skillName}</span> with {peer?.name}
                      </p>
                    </div>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                    sess.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'
                  }`}>
                    {sess.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 dark:bg-slate-900 p-3 rounded-2xl">
                  <div className="flex items-center gap-1.5 font-medium text-gray-700 dark:text-gray-300">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    {new Date(sess.scheduledDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1.5 font-medium text-gray-700 dark:text-gray-300">
                    <Clock className="w-4 h-4 text-blue-500" />
                    {sess.startTime} ({sess.durationMinutes} mins)
                  </div>
                </div>

                {/* Platform Action Buttons */}
                <div className="flex gap-2 pt-2">
                  {sess.meetingType === 'google_meet' ? (
                    <a
                      href={sess.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <ExternalLink className="w-4 h-4" /> Open Google Meet
                    </a>
                  ) : (
                    <button
                      onClick={() => setActiveCallSession(sess)}
                      className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Video className="w-4 h-4" /> Launch WebRTC Room
                    </button>
                  )}

                  {sess.status !== 'completed' && (
                    <button
                      onClick={() => handleMarkCompleted(sess._id)}
                      className="py-2.5 px-4 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-500/20"
                    >
                      Mark Complete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* WebRTC Video Call Modal */}
      {activeCallSession && (
        <VideoCallModal
          isOpen={true}
          onClose={() => setActiveCallSession(null)}
          peerName={activeCallSession.mentor?._id === currentUser?._id ? activeCallSession.student?.name : activeCallSession.mentor?.name}
          roomCode={activeCallSession._id.substring(0, 8)}
        />
      )}
    </div>
  );
};

export default SessionsPage;
