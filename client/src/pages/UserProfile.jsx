import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import BookingModal from '../components/sessions/BookingModal';
import VideoCallModal from '../components/calls/VideoCallModal';
import { 
  Award, Star, Calendar, Clock, MapPin, Globe, BookOpen, 
  MessageSquare, Video, CheckCircle, ShieldAlert, Heart, ExternalLink 
} from 'lucide-react';
import { useSelector } from 'react-redux';

const UserProfile = () => {
  const { id } = useParams();
  const { user: currentUser } = useSelector((state) => state.auth);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);

  useEffect(() => {
    api.get(`/users/${id}`)
      .then((res) => {
        setProfile(res.data.user);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center py-16 text-gray-500">Loading peer profile...</div>;
  if (!profile) return <div className="text-center py-16 text-gray-500">User profile not found.</div>;

  return (
    <div className="space-y-8 py-6">
      
      {/* Cover & Header Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-700 shadow-xl">
        <div className="h-48 md:h-64 relative">
          <img src={profile.coverPhoto} alt="Cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="relative px-6 md:px-8 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-16">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4">
            <img
              src={profile.profilePhoto}
              alt={profile.name}
              className="w-32 h-32 rounded-3xl object-cover border-4 border-white dark:border-slate-800 shadow-2xl"
            />
            <div className="text-center sm:text-left">
              <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center justify-center sm:justify-start gap-2">
                {profile.name}
                {profile.isVerified && <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-100" />}
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                {profile.occupation} • {profile.country}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <span className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full">
                  <Star className="w-3.5 h-3.5 fill-current" /> {profile.stats?.averageRating || 5.0} ({profile.stats?.totalReviews || 0} reviews)
                </span>
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full">
                  Level {profile.stats?.level || 1} Mentor
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 justify-center">
            <button
              onClick={() => setIsCallOpen(true)}
              className="px-5 py-3 rounded-2xl bg-slate-900 dark:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 hover:bg-slate-800 transition"
            >
              <Video className="w-4 h-4 text-emerald-400" /> Start WebRTC Call
            </button>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-brand-500/25 hover:opacity-90 transition"
            >
              Book Session
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Bio & Skills) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Bio */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-3">
            <h3 className="font-bold text-base text-gray-900 dark:text-white">About Mentor</h3>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{profile.bio}</p>
          </div>

          {/* Skills I Can Teach */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-500" /> Skills I Can Teach
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.skillsToTeach?.map((s, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-sm text-emerald-700 dark:text-emerald-300">{s.skillName}</h4>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-500 text-white">
                      {s.level}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{s.description || `${s.yearsOfExperience} years of experience`}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills I Want to Learn */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-500" /> Skills I Want to Learn
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.skillsToLearn?.map((s, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 space-y-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-sm text-blue-700 dark:text-blue-300">{s.skillName}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-600 dark:text-blue-300">
                      Target: {s.targetLevel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Availability & Stats) */}
        <div className="space-y-8">
          
          {/* Availability Calendar Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" /> Availability Schedule
            </h3>

            <div>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 block mb-2">Available Days</span>
              <div className="flex flex-wrap gap-2">
                {profile.availability?.days?.map((day, i) => (
                  <span key={i} className="px-3 py-1 rounded-xl bg-gray-100 dark:bg-slate-700 text-xs font-bold text-gray-800 dark:text-gray-200">
                    {day}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 block mb-2">Time Slots ({profile.availability?.timezone})</span>
              <div className="space-y-1.5">
                {profile.availability?.timeSlots?.map((slot, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-slate-900 p-2 rounded-xl">
                    <Clock className="w-3.5 h-3.5 text-amber-500" /> {slot}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gamification Stats */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-md space-y-4">
            <h3 className="font-bold text-base text-gray-900 dark:text-white">Peer Stats & Badges</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-gray-50 dark:bg-slate-900 rounded-2xl">
                <div className="text-lg font-black text-brand-500">{profile.stats?.teachingHours || 0} hrs</div>
                <div className="text-[10px] text-gray-500">Taught</div>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-900 rounded-2xl">
                <div className="text-lg font-black text-blue-500">{profile.stats?.learningHours || 0} hrs</div>
                <div className="text-[10px] text-gray-500">Learned</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        studentId={profile._id}
        studentName={profile.name}
        skillName={profile.skillsToTeach?.[0]?.skillName}
      />

      {/* WebRTC Video Call Modal */}
      <VideoCallModal
        isOpen={isCallOpen}
        onClose={() => setIsCallOpen(false)}
        peerName={profile.name}
        roomCode="skill-room-101"
      />
    </div>
  );
};

export default UserProfile;
