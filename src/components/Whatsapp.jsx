import React, { useState } from "react";
import whatsapp from "../assets/whatsapp.png";

const WhatsApp = () => {
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState(
    "Hello! I would like to know more about Buddha Yoga Studio Services."
  );

  const toggleChat = () => {
    setShowChat(!showChat);
  };

  const sendMessage = () => {
    const phone = "919542973829";
    //     const thankYou = `Thanks for contacting Dr.Ravikanth Amshala.
    // Call - 6305009776 - for appointments
    // Google location - SWAASTYA HEART & SKIN CLINIC - https://maps.app.goo.gl/gQMPv1FY4zsrx4R8A?g_st=iwb`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const quickText = (text) => {
    setMessage(text);
  };

  return (
    <>
      <div className="whatsapp-float" onClick={toggleChat}>
        <img src={whatsapp} alt="WhatsApp" />
      </div>

      {showChat && (
        <div className="whatsapp-chat-widget">
          <div className="chat-header">
            <div>
              <strong>Buddha Yoga Studio</strong>
              <div className="subtext">Typically replies instantly</div>
            </div>
            <button onClick={toggleChat}>
              <b>X</b>
            </button>
          </div>
          <div className="chat-body">
            <p> Hi there! How can we help you today?</p>
            <textarea
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button onClick={sendMessage}> Send Message</button>
            <p>Quick messages </p>
            <div className="quick-messages">
              <button
                onClick={() =>
                  quickText("Hello! I want to know about your Yoga culture")
                }
              >
                Yoga{" "}
              </button>
              <button
                onClick={() =>
                  quickText("Hello! I want to join in Meditation Practicing")
                }
              >
                Meditation Practicing
              </button>
              <button
                onClick={() => quickText("Hello!  I want to do Exercise")}
              >
                Exercise
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsApp;
