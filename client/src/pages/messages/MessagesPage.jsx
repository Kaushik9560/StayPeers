import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, MessageSquare, Compass, Phone, Video, Info } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../../components/common/Avatar';
import EmptyState from '../../components/common/EmptyState';

export const MessagesPage = () => {
  const { conversations, sendMessage } = useAppState();
  const [searchParams] = useSearchParams();
  
  // Active conversation state
  const [activeConvId, setActiveConvId] = useState(null);
  const [inputText, setInputText] = useState('');
  
  const chatBottomRef = useRef(null);

  // Parse chat query params to select thread (e.g., /messages?chat=u_1)
  const targetChatUserId = searchParams.get('chat');

  useEffect(() => {
    if (targetChatUserId) {
      // Find matching conversation
      const conv = conversations.find(c => c.user.id === targetChatUserId);
      if (conv) {
        setActiveConvId(conv.id);
      } else {
        // Fallback to select first chat if query is present but not matched
        if (conversations.length > 0) setActiveConvId(conversations[0].id);
      }
    } else if (conversations.length > 0 && !activeConvId) {
      // Select first conversation by default on desktop
      setActiveConvId(conversations[0].id);
    }
  }, [targetChatUserId, conversations]);

  // Scroll to bottom when conversation or message list updates
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeConvId, conversations]);

  const activeConv = conversations.find(c => c.id === activeConvId);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConvId) return;

    sendMessage(activeConvId, inputText);
    setInputText('');
  };

  return (
    <div 
      className="page-container animate-fade-in" 
      style={{ 
        height: 'calc(100vh - var(--topbar-height) - 1.5rem)', 
        padding: '1.25rem 2rem',
        overflow: 'hidden'
      }}
    >
      <div 
        className="card" 
        style={{ 
          display: 'flex', 
          width: '100%', 
          height: '100%', 
          padding: 0, 
          overflow: 'hidden' 
        }}
      >
        {/* Left conversations panel */}
        <div 
          style={{ 
            width: '320px', 
            borderRight: '1px solid var(--border-light)', 
            display: 'flex', 
            flexDirection: 'column' 
          }}
          className="chat-sidebar"
        >
          <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Direct Messages</h3>
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            {conversations.length === 0 ? (
              <p style={{ padding: '2rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                No active conversations
              </p>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem 1.25rem',
                    cursor: 'pointer',
                    backgroundColor: activeConvId === conv.id ? 'var(--primary-light)' : 'transparent',
                    borderBottom: '1px solid var(--border-light)',
                    transition: 'background var(--transition-fast)'
                  }}
                  className="chat-list-item"
                >
                  <Avatar src={conv.user.avatar} name={conv.user.name} online={conv.online} size="md" />
                  
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex justify-between align-center" style={{ marginBottom: '2px' }}>
                      <span style={{ fontWeight: '700', fontSize: '0.875rem', color: activeConvId === conv.id ? 'var(--primary)' : 'var(--text-primary)' }}>
                        {conv.user.name}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{conv.timestamp}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right chat conversation window */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fafbfd' }}>
          {activeConv ? (
            <>
              {/* Active Conversation Header */}
              <div 
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  backgroundColor: 'white', 
                  borderBottom: '1px solid var(--border-light)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between' 
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Avatar src={activeConv.user.avatar} name={activeConv.user.name} size="sm" online={activeConv.online} />
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '700' }}>{activeConv.user.name}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {activeConv.online ? 'Active now' : 'Away'}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="topbar-icon-button" style={{ width: '32px', height: '32px' }}><Phone size={16} /></button>
                  <button className="topbar-icon-button" style={{ width: '32px', height: '32px' }}><Video size={16} /></button>
                  <button className="topbar-icon-button" style={{ width: '32px', height: '32px' }}><Info size={16} /></button>
                </div>
              </div>

              {/* Messages container list */}
              <div 
                style={{ 
                  flex: 1, 
                  overflowY: 'auto', 
                  padding: '1.5rem', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '1rem' 
                }}
              >
                {activeConv.messages.map((msg, idx) => {
                  const isMe = msg.sender === 'me';
                  return (
                    <div 
                      key={idx} 
                      style={{ 
                        alignSelf: isMe ? 'flex-end' : 'flex-start',
                        maxWidth: '70%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: isMe ? 'flex-end' : 'flex-start'
                      }}
                    >
                      <div 
                        style={{ 
                          padding: '0.75rem 1rem', 
                          borderRadius: isMe ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                          backgroundColor: isMe ? 'var(--primary)' : 'white',
                          color: isMe ? 'white' : 'var(--text-primary)',
                          border: isMe ? 'none' : '1px solid var(--border-light)',
                          boxShadow: 'var(--shadow-sm)',
                          fontSize: '0.9rem',
                          lineHeight: '1.4'
                        }}
                      >
                        {msg.text}
                      </div>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        {msg.time}
                      </span>
                    </div>
                  );
                })}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input form footer */}
              <form 
                onSubmit={handleSend}
                style={{ 
                  padding: '1rem 1.5rem', 
                  backgroundColor: 'white', 
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  gap: '0.75rem'
                }}
              >
                <input
                  type="text"
                  placeholder="Type your message here..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="input-field"
                  style={{ borderRadius: 'var(--radius-round)' }}
                  required
                />
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ width: '40px', height: '40px', borderRadius: '50%', padding: 0 }}
                >
                  <Send size={16} />
                </button>
              </form>
            </>
          ) : (
            <EmptyState
              icon={MessageSquare}
              title="Select a peer to start chatting"
              description="Keep direct lines open with juniors, seniors, or alumni for career referrals and guidance."
            />
          )}
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .chat-sidebar {
            width: 100% !important;
            display: ${activeConvId ? 'none' : 'flex'} !important;
          }
          .chat-sidebar + div {
            display: ${activeConvId ? 'flex' : 'none'} !important;
          }
        }
      `}</style>
    </div>
  );
};

export default MessagesPage;
