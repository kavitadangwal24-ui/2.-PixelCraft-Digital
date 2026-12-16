
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>PixelCraft<span>.</span></h2>

          <p>
            We create modern digital experiences that help
            businesses grow, innovate and stand out.
          </p>

          <a href="mailto:info@pixelcraftdigital.com">
            <Mail size={17} />
            info@pixelcraftdigital.com
          </a>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-links">
          <h3>Get In Touch</h3>

          <p>
            <MapPin size={17} />
            India
          </p>

          <Link to="/admin/login">
            Admin Portal <ArrowUpRight size={15} />
          </Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} PixelCraft Digital.
          All rights reserved.
        </p>

        <p>Designed with creativity and passion.</p>
      </div>
    </footer>
  );
};

export default Footer;

