'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import Navbar from '../navbar/page';
import Footer from '../footer/page';
import Homepagbackground from '../homebackground/page';

const ChatBot = () => {
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! Ask me anything related to travel.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { type: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    const payload = {
      input_value: input,
      output_type: 'chat',
      input_type: 'chat',
      session_id: 'user_1'
    };

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    };

    try {
      const res = await fetch('http://64.227.128.181:7860/api/v1/run/d93f201d-badf-4936-b8e5-af2eccf8a02e', options);
      const data = await res.json();

      // Safely navigate to the bot response
      const botText =
        data?.outputs?.[0]?.outputs?.[0]?.results?.message?.text ||
        data?.outputs?.[0]?.outputs?.[0]?.results?.message?.data?.text || // sometimes response comes here
        'Sorry, I could not understand that.';

      setMessages((prev) => [...prev, { type: 'bot', text: botText }]);
    } catch (error) {
      console.error('API error:', error);
      setMessages((prev) => [...prev, { type: 'bot', text: 'Oops! Something went wrong.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div>
      <Navbar />
    <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem', backgroundColor: '#121212', minHeight: '100vh' }}>
      <div className="chatbot-container">
        <div className="chat-header">Sesame ChatBot</div>
        <div className="chat-window">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.type}`}>
              {msg.type === 'bot' ? (
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              ) : (
                msg.text
              )}
            </div>
          ))}
          {loading && <div className="message bot">Typing...</div>}
        </div>
        <div className="chat-input">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
          <button onClick={handleSend} disabled={loading}>
            Send
          </button>
        </div>
      </div>
    </div>
    <Footer />
   </div>
  );
};

export default ChatBot;
