import React, { useState } from 'react'

const ChatBox = () => {
  const [userInput, setUserInput] = useState('')
  const [messages, setMessages] = useState([])

  const handleSend = () => {
    if (userInput.trim() === '') return
    const newMessage = { sender: 'user', text: userInput }
    setMessages([...messages, newMessage])
    setUserInput('')
    
    // Later: fetch response from backend (FastAPI)
    setTimeout(() => {
      const aiReply = { sender: 'ai', text: 'This is an AI response (mock)...' }
      setMessages(prev => [...prev, aiReply])
    }, 800)
  }

  return (
    <div className="bg-gray-800 w-full max-w-2xl rounded-2xl shadow-lg p-6 flex flex-col space-y-4">
      <div className="flex-1 overflow-y-auto space-y-2 max-h-[400px]">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg ${
              msg.sender === 'user'
                ? 'bg-blue-600 self-end text-right'
                : 'bg-gray-700 text-left'
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none"
          placeholder="Type your message..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg font-semibold"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default ChatBox
