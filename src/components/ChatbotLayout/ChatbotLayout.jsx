// import './ChatbotForm.css';
import { useEffect, useRef, useState } from 'react';
import ChatbotInput from '../ChatbotInput/ChatbotInput';

function ChatbotLayout() {

   const [chatHistory, setChatHistory] = useState([]);



  return (
    <div>
        <h1>Chatbot Form</h1>
        <div className="chat-wrapper">
            <div className="chat-header">
                <h2>Chatbot</h2>
            </div>
            <div className="chat-body">
                <p>Welcome to the chatbot! How can I assist you today?</p>
            </div>
            <ChatbotInput setChatHistory={setChatHistory} />
        </div>
    </div>
  );
}

export default ChatbotLayout;