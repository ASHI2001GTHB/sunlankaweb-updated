"use client"

import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import "./Header.css"

const Header = () => {
  const { t, i18n } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  // Function to check if a link is active
  const isActive = (path) => {
    return location.pathname === path || 
           (location.pathname === '/home' && path === '/home');
  }

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ja" : "en"
    i18n.changeLanguage(newLang)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen) // Toggle dropdown menu
  }

  const handleLinkClick = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    const handleResize = () => {
      // Close menu when resizing to desktop view
      if (window.innerWidth > 1024 && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [isMenuOpen])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest(".nav-menu") && !event.target.closest(".hamburger-menu")) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("click", handleClickOutside)
    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [isMenuOpen])

  return (
    <header className={`headernav ${isScrolled ? "scrolled" : ""}`}>
      {/* Hamburger Menu for Mobile/Tablet - Now positioned on the left */}
      <div className="hamburger-menu" onClick={toggleMenu}>
        <div className={`hamburger-icon ${isMenuOpen ? "open" : ""}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <h1 className="logo">
        SUN LANKA <span className="vocational">VOCATIONAL</span>
      </h1>

      <nav className={`nav-menu ${isMenuOpen ? "open" : ""}`}>
        <ul>
          <li>
            <Link
              to="/home"
              className={`${isScrolled ? "scrolled" : ""} ${isActive('/home') ? "active" : ""}`}
              onClick={handleLinkClick}
            >
              {t("home")}
            </Link>
          </li>
          <li>
            <Link
              to="/academic"
              className={`${isScrolled ? "scrolled" : ""} ${isActive('/academic') ? "active" : ""}`}
              onClick={handleLinkClick}
            >
              {t("academic")}
            </Link>
          </li>
          <li>
            <Link
              to="/newsfeed"
              className={`${isScrolled ? "scrolled" : ""} ${isActive('/newsfeed') ? "active" : ""}`}
              onClick={handleLinkClick}
            >
              {t("newsfeed")}
            </Link>
          </li>
          <li>
            <Link
              to="/aboutus"
              className={`${isScrolled ? "scrolled" : ""} ${isActive('/aboutus') ? "active" : ""}`}
              onClick={handleLinkClick}
            >
              {t("aboutUs")}
            </Link>
          </li>
        </ul>
      </nav>

      <div className="header-right">
        <div className="toggle-button-cover">
          <div id="button-3" className="button r">
            <input className="checkbox" type="checkbox" onClick={toggleLanguage} />
            <div className="knobs"></div>
            <div className="layer"></div>
          </div>
        </div>

        <a href="contactus" className="contact-button">
          <span className="contact-button__icon-wrapper">
            <svg
              viewBox="0 0 14 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="contact-button__icon-svg"
              width="10"
            >
              <path
                d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                fill="currentColor"
              ></path>
            </svg>

            <svg
              viewBox="0 0 14 15"
              fill="none"
              width="10"
              xmlns="http://www.w3.org/2000/svg"
              className="contact-button__icon-svg contact-button__icon-svg--copy"
            >
              <path
                d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                fill="currentColor"
              ></path>
            </svg>
          </span>
        </a>
      </div>
    </header>
  )
}

export default Header
