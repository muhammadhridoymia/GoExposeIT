import React, { useState } from "react";
import chatIcon from "../photos/messagelogo.png"; // Replace with your icon path
import "../Style/Chatbutton.css"; // We will create this CSS file next

export default function ChatButton() {
  const [open, setOpen] = useState(false);

  const toggleChat = () => {
    setOpen(!open);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="chat-button" onClick={toggleChat}>
        <img src={chatIcon} alt="Chat" />
      </div>

      {/* Chat Popup */}
      {open && (
        <div className="chat-popup">
          <div className="chat-header">
            <h4>Chat with us</h4>
            <button className="close-btn" onClick={toggleChat}>×</button>
          </div>
          <div className="chat-body">
            <p>WhatsApp:01850511158</p>
          </div>
        </div>
      )}
    </>
  );
}
