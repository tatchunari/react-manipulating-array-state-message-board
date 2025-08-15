import React, { useState } from 'react';

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleAddMessage = () => {
    if (input.trim()) {
      setMessages([...messages, input]);
      setInput('');
    }
  };

  const handleDeleteMessage = (index) => {
    const newMessages = messages.filter((_, i) => i !== index);
    setMessages(newMessages);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <input
          id="message-text"
          name="message-text"
          type="text"
          placeholder="Enter message here"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="submit-message-button" onClick={handleAddMessage}>
          Submit
        </button>
      </div>
      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => handleDeleteMessage(index)}>
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;