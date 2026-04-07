import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <div className="card">
        <div className="form">
         
            <h5>Write Us !!</h5>
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="tel: XXX XXX XXXX" />
            <textarea name="msg" id="" placeholder="Your Massage Here..." rows={5}></textarea>
            
            <div className="button">
              <button>send</button>
            </div>
        </div>

        <div className="detail">
          <h3>Contact Us</h3>
          <div className="map">
            <i class="ri-map-pin-2-line"></i>
            <p>123 Street, New York, USA</p>
          </div>
          <div className="phone">
            <i class="ri-phone-line"></i>
            <p>+012 345 67890</p>
          </div>
          <div className="email">
            <i class="ri-mail-line"></i>
            <p>error@error.com</p>
          </div>
          <div className="website">
            <i class="ri-earth-fill"></i>
            <p>www.error.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
