import { useState } from "react";

function MessageBoard() {

  const [messages, setMessage] = useState([]);
  const [messageText, setMessageText] = useState("");

  const handleMessageTextChange = (e) => {
    setMessageText(e.target.value);
  }

  const handleAddMessage = (e) => {
    e.preventDefault();
    const newMessage = [...messages];
    newMessage.push(messageText);
    setMessage(newMessage);
    setMessageText("");
  }

  const handleDeleteMessage = (messageIndex) => {
    setMessage(messages.filter((message, index) => index !== messageIndex));
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <form onSubmit={handleAddMessage}>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={handleMessageTextChange}
          />
        </label>
        <button type="submit" className="submit-message-button">Submit</button>
      </div>
      </form>
      <div className="board">
          {messages.map((message, index) => {
            return (
              <div className="message">
                <h1>{message}</h1>
                <button className="delete-button" onClick={() => {handleDeleteMessage(index)}}>x</button>
              </div>
            )
          })}
      </div>
    </div>
  );
}

export default MessageBoard;
