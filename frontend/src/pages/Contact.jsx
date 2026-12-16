import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Website enquiry from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:info@pixelcraftdigital.com?subject=${subject}&body=${body}`;

    setStatus("Your email application is opening.");
  };

  return (
    <section className="contact-page">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">LET'S CONNECT</span>
          <h1>
            Get In <span>Touch.</span>
          </h1>
          <p>
            Have a project in mind or want to know more about our
            services? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Let's start a conversation</h2>
            <p>
              Share your ideas with us. We look forward to
              connecting with you.
            </p>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={21} />
              </div>
              <div>
                <span>Email</span>
                <p>info@pixelcraftdigital.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={21} />
              </div>
              <div>
                <span>Location</span>
                <p>India</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MessageCircle size={21} />
              </div>
              <div>
                <span>Connect with us</span>
                <p>We are happy to hear from you.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Send us a message</h2>

            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />

              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                maxLength={2000}
                required
              />

              <button type="submit">
                Send Message <Send size={17} />
              </button>
            </form>

            {status && <p className="contact-status">{status}</p>}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
