import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import { useSocket } from '../context/SocketContext';
import { useSelector } from 'react-redux';
import VideoCallModal from '../components/calls/VideoCallModal';
import { 
  Send, Paperclip, Image as ImageIcon, Video, Phone, 
  Smile, FileText, CheckCheck, Users, Search 
} from 'lucide-react';

const ChatPage = () => {
  const [searchParams] = useSearchParams();
  const targetUserId = searchParams.get('user');

  const { socket, onlineUsers } = useSocket();
  const { user: currentUser } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState('direct'); // 'direct' | 'groups'
  const [conversations, setConversations] = useState([]);
  const [selectedPeer, setSelectedPeer] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  const messagesEndRef = useRef(null);

  // Fetch connections for chat list
  useEffect(() => {
    api.get('/connections')
      .then((res) => {
        const conns = res.data.connections.filter(c => c.status === 'accepted');
        const peers = conns.map(c => c.requester._id === currentUser?._id ? c.recipient : c.requester);
        setConversations(peers);

        if (targetUserId) {
          const match = peers.find(p => p._id === targetUserId);
          if (match) setSelectedPeer(match);
        } else if (peers.length > 0) {
          setSelectedPeer(peers[0]);
        }
      })
      .catch((err) => console.error(err));
  }, [currentUser, targetUserId]);

  // Fetch messages when selectedPeer changes
  useEffect(() => {
    if (selectedPeer?._id) {
      api.get(`/messages/direct/${selectedPeer._id}`)
        .then((res) => {
          setMessages(res.data.messages);
        })
        .catch((err) => console.error(err));
    }
  }, [selectedPeer]);

  // Socket listener for real-time messages & typing
  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (newMessage) => {
      if (newMessage.sender === selectedPeer?._id || newMessage.sender?._id === selectedPeer?._id) {
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const handleTyping = ({ userId }) => {
      if (userId === selectedPeer?._id) setIsTyping(true);
    };

    const handleStopTyping = ({ userId }) => {
      if (userId === selectedPeer?._id) setIsTyping(false);
    };

    socket.on('receive_direct_message', handleReceiveMessage);
    socket.on('user_typing', handleTyping);
    socket.on('user_stopped_typing', handleStopTyping);

    return () => {
      socket.off('receive_direct_message', handleReceiveMessage);
      socket.off('user_typing', handleTyping);
      socket.off('user_stopped_typing', handleStopTyping);
    };
  }, [socket, selectedPeer]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedPeer) return;

    const payload = {
      recipientId: selectedPeer._id,
      text: inputText
    };

    api.post('/messages/direct', payload)
      .then((res) => {
        setMessages((prev) => [...prev, res.data.message]);
        if (socket) {
          socket.emit('send_direct_message', { ...res.data.message, recipientId: selectedPeer._id });
        }
        setInputText('');
      })
      .catch((err) => console.error(err));
  };

  const isPeerOnline = selectedPeer && onlineUsers.includes(selectedPeer._id);

  return (
    <div className="h-[82vh] my-4 bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-2xl overflow-hidden flex">
      
      {/* Left Sidebar (Conversations List) */}
      <div className="w-80 border-r border-gray-100 dark:border-slate-700/80 flex flex-col bg-gray-50/50 dark:bg-slate-900/50">
        
        {/* Header Tabs */}
        <div className="p-4 border-b border-gray-100 dark:border-slate-700">
          <h2 className="font-extrabold text-lg text-gray-900 dark:text-white mb-3">Messages</h2>
          <div className="flex bg-gray-200 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('direct')}
              className={`flex-1 py-1.5 rounded-lg transition ${activeTab === 'direct' ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow' : 'text-gray-500'}`}
            >
              Direct Peers
            </button>
          </div>
        </div>

        {/* Peer Conversations */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.length === 0 ? (
            <div className="text-center py-8 text-xs text-gray-400">No active chat partners yet. Connect with a peer to start messaging!</div>
          ) : (
            conversations.map((peer) => {
              const isSelected = selectedPeer?._id === peer._id;
              const isOnline = onlineUsers.includes(peer._id);

              return (
                <div
                  key={peer._id}
                  onClick={() => setSelectedPeer(peer)}
                  className={`p-3 rounded-2xl flex items-center gap-3 cursor-pointer transition ${isSelected ? 'bg-brand-500/10 border border-brand-500/30' : 'hover:bg-gray-100 dark:hover:bg-slate-800'}`}
                >
                  <div className="relative">
                    <img src={peer.profilePhoto} alt={peer.name} className="w-11 h-11 rounded-xl object-cover" />
                    {isOnline && <span className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-800 absolute -bottom-0.5 -right-0.5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate">{peer.name}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{peer.occupation || 'Peer Learner'}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right Chat Area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-slate-800">
        {selectedPeer ? (
          <>
            {/* Top Chat Header */}
            <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={selectedPeer.profilePhoto} alt={selectedPeer.name} className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white">{selectedPeer.name}</h3>
                  <p className="text-[11px] text-emerald-500 font-semibold">
                    {isPeerOnline ? '• Online Now' : 'Offline'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsCallModalOpen(true)}
                  className="p-2.5 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 hover:bg-brand-500/20 font-bold transition flex items-center gap-1.5 text-xs"
                >
                  <Video className="w-4 h-4" /> Start Video Call
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/30 dark:bg-slate-900/30">
              {messages.map((msg, idx) => {
                const isMe = msg.sender === currentUser?._id || msg.sender?._id === currentUser?._id;

                return (
                  <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-md px-4 py-3 rounded-2xl text-xs space-y-1 shadow-sm ${isMe ? 'bg-gradient-to-r from-brand-600 to-emerald-500 text-white rounded-br-none' : 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-bl-none border border-gray-100 dark:border-slate-600'}`}>
                      <p>{msg.text}</p>
                      <div className={`text-[9px] text-right ${isMe ? 'text-emerald-100' : 'text-gray-400'}`}>
                        {new Date(msg.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                );
              })}
              {isTyping && <div className="text-xs text-gray-400 italic font-medium">{selectedPeer.name} is typing...</div>}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-100 dark:border-slate-700 flex items-center gap-3">
              <input
                type="text"
                placeholder={`Message ${selectedPeer.name}...`}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
              />
              <button
                type="submit"
                className="p-3 rounded-2xl bg-gradient-to-r from-brand-600 to-emerald-500 text-white shadow-lg shadow-brand-500/25 hover:opacity-90 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-xs text-gray-400">Select a peer to start real-time messaging.</div>
        )}
      </div>

      {/* WebRTC Video Call Modal */}
      <VideoCallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
        peerName={selectedPeer?.name}
        roomCode="chat-room-101"
      />
    </div>
  );
};

export default ChatPage;
