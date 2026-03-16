import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';

// Connect to the backend
const BACKEND_URL = 'http://localhost:5000';

function App() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [username, setUsername] = useState('');
  const [isJoined, setIsJoined] = useState(false);

  useEffect(() => {
    // Only fetch history once
    const fetchHistory = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/api/messages`);
        setMessages(res.data);
      } catch (err) {
        console.error('Failed to fetch message history:', err);
      }
    };
    fetchHistory();
  }, []);

  const handleJoinChat = (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    // Initialize Socket Connection
    const newSocket = io(BACKEND_URL);
    setSocket(newSocket);

    newSocket.on('connect', () => setIsConnected(true));
    newSocket.on('disconnect', () => setIsConnected(false));

    newSocket.on('receive_message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    setIsJoined(true);
  };

  const handleSendMessage = (messageContent) => {
    if (socket && isConnected) {
      socket.emit('send_message', { sender: username, content: messageContent });
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (socket) socket.disconnect();
    };
  }, [socket]);

  return (
    <div className="app-container">
      {!isJoined ? (
        <div className="identity-setup">
          <h2>Welcome to PulseChat</h2>
          <p>A simple, real-time messaging experience.</p>
          <form className="setup-form" onSubmit={handleJoinChat}>
            <input
              type="text"
              placeholder="Enter your unique display name..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn-primary" disabled={!username.trim()}>
              Join Chat
            </button>
          </form>
        </div>
      ) : (
        <>
          <header className="chat-header">
            <h1>PulseChat</h1>
            <div className="status-indicator">
              <span className={`status-dot ${isConnected ? 'connected' : ''}`}></span>
              {isConnected ? 'Online' : 'Reconnecting...'}
            </div>
          </header>

          <main className="main-content">
            <div className="chat-area">
              <ChatWindow messages={messages} currentUser={username} />
              <MessageInput onSendMessage={handleSendMessage} />
            </div>
          </main>
        </>
      )}
    </div>
  );
}

export default App;
