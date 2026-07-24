import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { bookNewSession } from '../../redux/sessionSlice';
import { Calendar, Clock, Video, VideoOff, X } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, studentId, studentName, skillName }) => {
  const dispatch = useDispatch();
  const [topic, setTopic] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [startTime, setStartTime] = useState('10:00 AM');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [meetingType, setMeetingType] = useState('webrtc');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(bookNewSession({
      studentId,
      skillName: skillName || 'General Skill Swap',
      topic,
      scheduledDate,
      startTime,
      durationMinutes: Number(durationMinutes),
      meetingType,
      notes
    }));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl p-6 border border-gray-100 dark:border-slate-700 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-700">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">
            Book Skill Swap Session
          </h3>
          <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Session Topic / Goals</label>
            <input
              type="text"
              required
              placeholder="e.g. React Hooks Deep Dive or Spoken Tamil Practice"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Date</label>
              <input
                type="date"
                required
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Start Time</label>
              <input
                type="text"
                required
                placeholder="10:00 AM"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Meeting Platform</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMeetingType('webrtc')}
                className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${meetingType === 'webrtc' ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'border-gray-200 dark:border-slate-700'}`}
              >
                <Video className="w-4 h-4" /> Built-in WebRTC Video
              </button>
              <button
                type="button"
                onClick={() => setMeetingType('google_meet')}
                className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${meetingType === 'google_meet' ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'border-gray-200 dark:border-slate-700'}`}
              >
                <Calendar className="w-4 h-4" /> Google Meet Link
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Notes / Preparation</label>
            <textarea
              rows={3}
              placeholder="Add links or prerequisites for your peer..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-sm font-semibold rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white shadow-lg shadow-brand-500/25 hover:opacity-90"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
