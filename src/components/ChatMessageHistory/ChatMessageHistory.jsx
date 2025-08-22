

function ChatMessageHistory({chat , index}) {


    return (
        <>
            <div key={index} className={`chat-message ${chat.sender}`}>
                <strong>{chat.sender === 'user' ? 'You' : 'Bot'}:</strong> {chat.message}
                {chat.sender === 'bot' && <span className="bot-response"> (Bot response)</span>}
                {/* <p>{chat.text}</p> */}
            </div>
        </>
    )
}

export default ChatMessageHistory;