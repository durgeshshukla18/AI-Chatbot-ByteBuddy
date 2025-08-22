import { useRef } from 'react';



function ChatbotInput({setChatHistory }) {

     const inputRef = useRef();



    const handleFormSubmit = (event) => {
        event.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if (!userMessage) {
            alert("Please enter a message.");
            return;
        }
        inputRef.current.value="";
        // Handle form submission logic here
        console.log("User message:", userMessage);
        console.log("Form submitted");

        // Update chat history
        setChatHistory((prevHistory) => [...prevHistory, { sender: 'user', message: userMessage }]);

        // Simulate bot response
        setTimeout(() => {
            const botResponse = `This is a simulated response to: "${userMessage}"`;
            console.log("Bot response:", botResponse);
            setChatHistory((prevHistory) => [...prevHistory, { sender: 'bot', message: botResponse }]);
        }, 1000); // Simulate a delay for bot response

        

    }



    return(
        <>
         <form className="chat-input" onSubmit={handleFormSubmit}>
                <input ref={inputRef} type="text" placeholder="Type your message here..." required />
                <button>Send</button>
        </form>
        </>
    )
}

export default ChatbotInput;