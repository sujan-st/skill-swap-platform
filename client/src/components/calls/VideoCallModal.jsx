import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Monitor, Maximize2 } from 'lucide-react';

const VideoCallModal = ({ isOpen, onClose, peerName, roomCode }) => {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      navigator.mediaDevices?.getUserMedia({ video: true, audio: true })
        .then((stream) => {
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch((err) => console.log('Camera access simulation/fallback:', err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in">
      <div className="w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col h-[80vh]">
        
        {/* Call Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <div>
              <h3 className="text-white font-bold text-base">Live Skill Swap Call with {peerName || 'Peer'}</h3>
              <p className="text-xs text-slate-400">Room ID: {roomCode || 'peer-room-101'}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>

        {/* Video Grid */}
        <div className="relative flex-1 bg-slate-950 p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center justify-center">
          
          {/* Peer Stream (Main View) */}
          <div className="relative w-full h-full bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
              alt="Peer"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-semibold text-white">
              {peerName || 'Peer Mentor'}
            </div>
          </div>

          {/* Local User Stream */}
          <div className="relative w-full h-full bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800">
            {cameraOn ? (
              <video ref={localVideoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-500">
                <VideoOff className="w-12 h-12 mb-2" />
                <span className="text-xs font-medium">Camera Disabled</span>
              </div>
            )}
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-semibold text-white">
              You (Teaching/Learning)
            </div>
          </div>
        </div>

        {/* Call Controls Bar */}
        <div className="flex items-center justify-center gap-4 py-4 bg-slate-950 border-t border-slate-800">
          <button
            onClick={() => setMicOn(!micOn)}
            className={`p-4 rounded-full font-bold transition ${micOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-600 text-white'}`}
          >
            {micOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </button>

          <button
            onClick={() => setCameraOn(!cameraOn)}
            className={`p-4 rounded-full font-bold transition ${cameraOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-rose-600 text-white'}`}
          >
            {cameraOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </button>

          <button
            onClick={() => setIsScreenSharing(!isScreenSharing)}
            className={`p-4 rounded-full font-bold transition ${isScreenSharing ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
          >
            <Monitor className="w-6 h-6" />
          </button>

          <button
            onClick={onClose}
            className="p-4 rounded-full bg-rose-600 text-white hover:bg-rose-700 font-bold transition shadow-lg shadow-rose-600/30"
          >
            <PhoneOff className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCallModal;
