"use client"

import React from "react"
import { FaPhone, FaEnvelope, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { FaHome, FaBookOpen, FaInfoCircle, FaNewspaper } from 'react-icons/fa';

import { Link } from "react-router-dom";
import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company name section */}    
        <div className="contact-info">
          <div className="name-section">
            <h2 className="name">SUN LANKA <span className="surname">VOCATIONAL TRAINING CENTRE</span></h2>
          </div>
        </div>


        {/* Container with three rows */}  
        <div className="footer-row">

          {/* Left row section - Profile photo area */}
          <div className="footer-left">
            <div className="profile-photo-container">
              <div className="profile-photo">
                {/* Placeholder for profile image */}
                <div className="photo-placeholder">
                  <img src="./images/footer/sun.jpg" alt="Sun Lanka" className="company-image" />
                </div>
              </div>
            </div>
          </div>


          {/* Center row section */}
          <div className="footer-center">

            {/* Contact details */}
            <div className="contact-details">

                {/* Phone number */}
                <div className="contact-item">
                  <span className="contact-icon"><FaPhone /></span>
                  <span className="contact-text"><b>Phone</b> <br/><a href="tel:+94114382900" className="contact-text">+94 114 382 900</a></span>
                </div>

                {/* Email address */}
                <div className="contact-item">
                  <span className="contact-icon"><FaEnvelope /></span>
                  <span className="contact-text"><b>Email</b> <br/><a href="mailto:sunlaankaar@gmail.com" className="contact-text">sunlaankaar@gmail.com</a></span>
                </div>

                {/* Website */}
                <div className="contact-item">
                  <span className="contact-icon"><FaClock /></span>
                  <span className="contact-text"><b>Monday - Saturday</b> <br/> 9:00 AM - 4:00 PM</span>
                </div>

                {/* Physical address */}
                <div className="contact-item address">
                  <span className="contact-icon"><FaMapMarkerAlt /></span>
                  <span className="contact-text">
                    <b>Address</b> <br/>
                    543, Athurugiriya Road <br/>Malabe, Sri Lanka
                  </span>
                </div>
            
            </div>

         

            
            
              {/* Quick Links */}
              <div className="link-details">
                <div className="link-item">
                  <span className="link-text"><b>Quick Links</b></span>
                </div>

                <div className="link-item">
                  <Link to="/" className="link-link">
                    <FaHome className="link-icon" /> Home Page
                  </Link>
                </div>

                <div className="link-item">
                  <Link to="/courses" className="link-link">
                    <FaBookOpen className="link-icon" /> All Courses
                  </Link>
                </div>

                <div className="link-item">
                  <Link to="/about" className="link-link">
                    <FaInfoCircle className="link-icon" /> About Us
                  </Link>
                </div>

                <div className="link-item">
                  <Link to="/admin-login" className="link-link">
                    <FaNewspaper className="link-icon" /> Newsfeed
                  </Link>
                </div>
              </div>
            
          </div>
          
        </div>

        {/* Brand section with social media icons after row container*/}
        <div className="brand-section">
          
              <ul class="wrapper">
                 <a
                    data-social="whatsapp"
                    aria-label="Whatsapp"
                    href="https://l.facebook.com/l.php?u=https%3A%2F%2Fwa.me%2F94729253277%3Ffbclid%3DIwZXh0bgNhZW0CMTAAAR0mvR9mKs8aSg1ooy_GhHKLH4Mct9bxREJu-00uAsCIQ79aS6VzFNjnJQg_aem_fnCxfjuFj2DRCenDjy8rbA&h=AT0zI7ekSD4FeHb1ORnxZmF9Y9scW9OJwgrzOa8xzvqJHr6e1Kc-kmuCcdMtGnGyvThsKyFYOTMcEByNP0LFegi3_nNmywuhU0XdK07V1N_4Z_jPJPM-IcI2B1bJZWNXSkZU"
                  ></a>
                <li class="icon facebook">
                  <span class="tooltip">Facebook</span>
                  
                  <svg
                    viewBox="0 0 320 512"
                    height="1.2em"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"
                    ></path>
                  </svg>
                </li>
                <li className="icon whatsapp">
                  <a
                    data-social="facebook"
                    aria-label="Facebook"
                    href="https://www.facebook.com/profile.php?id=100090698896706"
                  ></a>
                  <span className="tooltip">WhatsApp</span>
                   
                  <svg height="1.2em" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"></path>
                  </svg>
                </li>
                <li class="icon instagram">
                  <a
                    data-social="instagram"
                    aria-label="Instagram"
                    href="https://www.instagram.com/sun lanka vocational"
                  ></a>
                  <span class="tooltip">Instagram</span>
                  
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="1.2em"
                    fill="currentColor"
                    class="bi bi-instagram"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"
                    ></path>
                  </svg>
                </li>
                <li className="icon location">
                  <a
                    href="https://maps.app.goo.gl/2p5o8yA8fWSMkX8e6"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Location"
                  >
                    <span className="tooltip">Location</span>
                    <FaMapMarkerAlt />
                  </a>
                </li>

              </ul>

          </div>
          <div className="footer-curve">
          <p>©2025 Sun Lanka. All rights reserved.</p>
          
      </div>
      </div>
          
    

    </footer>
  )
}

export default Footer
