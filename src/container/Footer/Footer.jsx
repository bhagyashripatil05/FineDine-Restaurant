import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./Footer.css";

function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("❌ Please enter a valid email address.");
      return;
    }

    const serviceID = "service_finedine123";
    const templateID = "template_1190610";
    const publicKey = "3216hb1gYF2-clZhl";

    const templateParams = {
      to_email: "bhagyashripatil0504@gmail.com", // Replace with your email template variable
      from_email: email, // User's entered email
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setMessage("✅ Email sent successfully!");
        setEmail("");
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setMessage("❌ Failed to send email. Please try again.");
      });
  };

  return (
    <div className="Footer">
      <div className="foocon">
        <h2>Subscribe To Our Newsletter</h2>
        <h5>And Never Miss Latest Updates!</h5>

        <form onSubmit={sendEmail}>
          <input
            type="email"
            id="tb"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmailChange}
            required
          />
          <input type="submit" className="mybutton" value="Subscribe" />
        </form>

        {message && <p className="footer-message">{message}</p>}
      </div>
    </div>
  );
}

export default Footer;


