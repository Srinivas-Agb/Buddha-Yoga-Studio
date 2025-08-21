import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "../home/Navbar";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

     const formData = new FormData(form.current);
    const name = formData.get("user_name").trim();
    const email = formData.get("user_email").trim();
    const phone = formData.get("telephone").trim();
    const message = formData.get("message").trim();

    if (!name || !email || !phone || !message) {
      alert("Enter all your details");
      return;
    }

    emailjs
      .sendForm("service_fvx0ufb", "template_0nit2ox", form.current, {
        publicKey: "sM6JB4uMEVaak57gZ",
      })
      .then(
  (result) => {
    console.log("SUCCESS!", result);
    alert("Your message was sent successfully!");
  },
  (error) => {
    console.log("FAILED...", error);
    alert("Something went wrong. Please try again later.");
  }
);
  };
  return (
    <>
    <Navbar/>
      <section className="contact">
        <section className="inner">
          <div className="head">Contact Vanasthalipuram Center</div>
          <div className="below">For more information about the programs</div>
          <form action="" ref={form} onSubmit={sendEmail}>
            <input
              className="input"
              type="text"
              placeholder="Your full name"
              name="user_name"
            />
            <input
              className="input"
              type="text"
              placeholder="Your e-mail address"
              name="user_email"
            />
            <input
              className="input"
              type="text"
              placeholder="Telephone number"
              name="telephone"
            />
            <input
              className="input"
              id="message"
              type="text"
              placeholder="Write your message here"
              name="message"
            />
            <button type="submit">CONTACT US</button>
          </form>
        </section>
      </section>
    </>
  );
};

export default Contact;
