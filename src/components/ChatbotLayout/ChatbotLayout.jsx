// import './ChatbotForm.css';
import { useEffect, useRef, useState } from 'react';
import ChatbotInput from '../ChatbotInput/ChatbotInput';
import ChatMessageHistory from '../ChatMessageHistory/ChatMessageHistory';

function ChatbotLayout() {

   const [chatHistory, setChatHistory] = useState([]);

//    const generateBotResponse = (userMessage) => {

    const apiUrl = import.meta.env.VITE_API_URL;

    const generateBotResponse = async (userMessage) => {
         const updateChatHistory = 
         setChatHistory(updateChatHistory);

        console.log("Updated chat history:", updateChatHistory);

        

        userMessage = userMessage.map((msg) => msg.message).join(' ');
        console.log("User message for API:", userMessage);

        const requestBody = {
            "model": "gemini-2.5-flash",
            "messages": [
                {
                    "role": "user",
                    "content": userMessage
                }
            ],
            "temperature": 0.2,
            "maxOutputTokens": 1024,
            "topP": 0.8,
            "topK": 40
        };

        try {
            return await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody),
            })
            .then(response => response.json())
            .then(data => {
                console.log("API Response:", data);
                if (data.candidates && data.candidates.length > 0) {
                    return data.candidates[0].content;
                } else {
                    throw new Error("No candidates found in API response");
                }
            });
            
        } catch (error) {
            console.error("Error generating bot response:", error);
            return "Sorry, I couldn't process your request.";
            
        }


    }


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
            <div className="chat-history">
                {chatHistory.map((chat, index) => (
                    <ChatMessageHistory key={index} chat={chat} />
                ))}
            </div>


            <ChatbotInput setChatHistory={setChatHistory}  />
        </div>
    </div>
  );
}

export default ChatbotLayout;