
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaArrowRight,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {

  // UPDATE THESE WITH YOUR OFFICIAL SOCIAL MEDIA PAGE LINKS

  const socialLinks = {
    instagram: "https://www.instagram.com/SSID_2025/",
    facebook: "https://www.facebook.com/your-page-name",
    youtube: "https://www.youtube.com/@your-channel",
  };

  return (
    <footer className="sv-footer">

      {/* MAIN FOOTER */}

      <div className="sv-footer-container">

        {/* BRAND SECTION */}

        <div className="sv-footer-brand">

          <Link to="/" className="sv-footer-brand-name">
            SIVENTHRA<span className="sv-footer-brand-dot">.</span>
          </Link>

          <div className="sv-footer-brand-subtitle">
            INTERIOR & DECORS
          </div>

          <p className="sv-footer-description">
            Transforming ordinary spaces into extraordinary experiences.
            Discover premium curtains, blinds, wallpapers, home decor,
            automation and innovative interior solutions with Siventhra.
          </p>

          <div className="sv-footer-tagline">
            Creative Spaces, Happy Faces.
          </div>

          {/* SOCIAL MEDIA */}

          <div className="sv-footer-social-heading">
            FOLLOW OUR JOURNEY
          </div>

          <div className="sv-footer-socials">

            <a
              href={socialLinks.instagram}
              target="https://www.instagram.com/siventhra_2025?cnvx=eG11M21naGlmOXQ5"
              rel="noopener noreferrer"
              className="sv-footer-social-icon"
              aria-label="Instagram"
            >
              <FaInstagram className="sv-footer-social-svg" />
            </a>

            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="sv-footer-social-icon"
              aria-label="Facebook"
            >
              <FaFacebookF className="sv-footer-social-svg" />
            </a>

            <a
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="sv-footer-social-icon"
              aria-label="YouTube"
            >
              <FaYoutube className="sv-footer-social-svg" />
            </a>

            <a
              href="https://wa.me/916383431936"
              target="_blank"
              rel="noopener noreferrer"
              className="sv-footer-social-icon"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="sv-footer-social-svg" />
            </a>

          </div>

        </div>

        {/* QUICK LINKS */}

        <div className="sv-footer-column">

          <h3 className="sv-footer-heading">
            Explore
          </h3>

          <div className="sv-footer-heading-line"></div>

          <ul className="sv-footer-list">

            <li className="sv-footer-list-item">
              <Link to="/" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Home
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/about" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                About Us
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/contact" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Contact
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/Feedback" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Customer Reviews
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/orderrequest" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Request a Quote
              </Link>
            </li>

          </ul>

        </div>

        {/* SERVICES */}

        <div className="sv-footer-column">

          <h3 className="sv-footer-heading">
            Our Services
          </h3>

          <div className="sv-footer-heading-line"></div>

          <ul className="sv-footer-list">

            <li className="sv-footer-list-item">
              <Link to="/Pages/Curtains" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Curtains & Drapes
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/Pages/BlindsPage" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Window Blinds
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/Pages/Wallpapers" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Wallpapers
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/Pages/CeilingHangers" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Ceiling Hangers
              </Link>
            </li>

            <li className="sv-footer-list-item">
              <Link to="/Pages/BlindsSection" className="sv-footer-link">
                <FaArrowRight className="sv-footer-link-icon" />
                Blinds Collection
              </Link>
            </li>

          </ul>

        </div>

        {/* CONTACT */}

        <div className="sv-footer-column sv-footer-contact">

          <h3 className="sv-footer-heading">
            Get In Touch
          </h3>

          <div className="sv-footer-heading-line"></div>

          {/* PHONE */}

          <div className="sv-footer-contact-item">

            <div className="sv-footer-contact-icon">
              <FaPhoneAlt className="sv-footer-contact-svg" />
            </div>

            <div className="sv-footer-contact-info">

              <span className="sv-footer-contact-label">
                CALL US
              </span>

              <a
                href="tel:+916383431936"
                className="sv-footer-contact-link"
              >
                +91 63834 31936
              </a>

            </div>

          </div>

          {/* EMAIL */}

          <div className="sv-footer-contact-item">

            <div className="sv-footer-contact-icon">
              <FaEnvelope className="sv-footer-contact-svg" />
            </div>

            <div className="sv-footer-contact-info">

              <span className="sv-footer-contact-label">
                EMAIL US
              </span>

              <a
                href="mailto:siventhra5@gmail.com"
                className="sv-footer-contact-link"
              >
                siventhra5@gmail.com
              </a>

            </div>

          </div>

          {/* LOCATION */}

          <div className="sv-footer-contact-item">

            <div className="sv-footer-contact-icon">
              <FaMapMarkerAlt className="sv-footer-contact-svg" />
            </div>

            <div className="sv-footer-contact-info">

              <span className="sv-footer-contact-label">
                OUR LOCATION
              </span>

              <span className="sv-footer-location">
                Nellore, Andhra Pradesh, India
              </span>

            </div>

          </div>

          {/* WHATSAPP BUTTON */}

          <a
            href="https://wa.me/916383431936"
            target="_blank"
            rel="noopener noreferrer"
            className="sv-footer-whatsapp-button"
          >
            <FaWhatsapp className="sv-footer-whatsapp-icon" />
            Chat on WhatsApp
            <FaArrowRight className="sv-footer-whatsapp-arrow" />
          </a>

        </div>

      </div>

      {/* FOOTER BOTTOM */}

      <div className="sv-footer-bottom">

        <div className="sv-footer-bottom-inner">

          <p className="sv-footer-copyright">
            © {new Date().getFullYear()} Siventhra Interior & Decors.
            All Rights Reserved.
          </p>

          <p className="sv-footer-made">
            Crafted with
            <span className="sv-footer-heart"> ♥ </span>
            in Nellore, India
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
