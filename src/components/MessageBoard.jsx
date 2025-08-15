import { useState } from "react";
function MessageBoard() {
  const [message, setMessage] = useState([]);
  const [text, setText] = useState("");

  const changeMessage = (event) => {
    setText(event.target.value);
  };
  const addMessage = (event) => {
    event.preventDefault();
    const newMessage = [...message];
    newMessage.push(text);
    setMessage(newMessage);
    setText("");
  };
  const deleteMessage = (messageIndex) => {
    const newMessage = [...message];
    newMessage.splice(messageIndex, 1);
    setMessage(newMessage);
  };
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <form onSubmit={addMessage}>
        <div className="message-input-container">
          <label>
            <input
              id="message-text"
              name="message-text"
              type="text"
              placeholder="Enter message here"
              onChange={changeMessage}
              value={text}
            />
          </label>
          <button className="submit-message-button" type="submit">Submit</button>
        </div>
      </form>
      <div className="board">
        {message.map((message, index) => {
          return (
            <div key={index} className="message">
              <h1>{message}</h1>
              <button className="delete-button" onClick={() => deleteMessage(index)}>
                x
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MessageBoard;
