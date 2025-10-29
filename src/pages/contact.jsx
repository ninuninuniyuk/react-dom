import React from "react";

function Contact() {
  return (
    <div className="content-box">
      <h2>Contact</h2>
      <p>
        Letsgaww hubungin aku buat jadi teman yang lebih dekat lagi xixixi
      </p>
      <button className="contact-button" onClick={() => window.location = "mailto:niaanggita754@gmail.com"}>
        Kirim Email ✉️
      </button>
    </div>
  );
}

export default Contact;
