import { useEffect, useRef } from 'react';

const ChatWindow = ({ messages, currentUser }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="messages-container">
      {messages.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', margin: 'auto' }}>
          <p>No messages yet. Be the first to say hi!</p>
        </div>
      ) : null}
      
      {messages.map((msg, index) => {
        const isOwned = msg.sender === currentUser;
        
        return (
          <div 
            key={index} 
            className={`message-wrapper ${isOwned ? 'owned' : 'others'}`}
          >
            {!isOwned && <div className="message-sender">{msg.sender}</div>}
            <div className="message-bubble">
              {msg.content}
              <div className="message-time">
                {formatTime(msg.timestamp || new Date())}
              </div>
            </div>
          </div>
        );
      })}
      
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatWindow;
