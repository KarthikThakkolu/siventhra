
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaChevronDown,
  FaArrowRight,
  FaBars,
  FaTimes,
  FaImages,
  FaCalculator,
  FaUserShield,
} from "react-icons/fa";

import "./Navbar.css";
import logo from "../assets/siventhra logo.jpeg";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isWallpapersOpen, setIsWallpapersOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProductsOpen(false);
    setIsWallpapersOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((previous) => !previous);
    setIsProductsOpen(false);
    setIsWallpapersOpen(false);
  };

  const toggleProducts = () => {
    setIsProductsOpen((previous) => !previous);
    setIsWallpapersOpen(false);
  };

  const toggleWallpapers = () => {
    setIsWallpapersOpen((previous) => !previous);
    setIsProductsOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link-active" : ""}`;

  return (
    <div className="navbar-shell">
      <div className="navbar">

        {/* BRAND */}
        <div className="navbar-logo">
          <Link to="/" className="logo-link" onClick={closeMenu}>
            <div className="logo-frame">
              <img
                src={logo}
                alt="Siventhra Interior and Decors"
                className="logo-img"
              />
            </div>

            <div className="brand-content">
              <div className="brand-name">Siventhra</div>
              <div className="brand-subtitle">
                INTERIOR & DECORS
              </div>
            </div>
          </Link>
        </div>

        {/* NAVIGATION */}
        <div className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
          <div className="navbar-links">

            {/* HOME */}
            <div className="navbar-item">
              <NavLink
                to="/"
                end
                className={navLinkClass}
                onClick={closeMenu}
              >
                Home
              </NavLink>
            </div>

            {/* PRODUCTS DROPDOWN */}
            <div
              className={`navbar-item services-item ${
                isProductsOpen ? "services-open" : ""
              }`}
            >
              <button
                type="button"
                className="services-button"
                onClick={toggleProducts}
                aria-expanded={isProductsOpen}
              >
                <span>Products</span>
                <FaChevronDown className="services-arrow" />
              </button>

              <div
                className={`dropdown-menu ${
                  isProductsOpen ? "show" : ""
                }`}
              >
                <div className="dropdown-heading">
                  EXPLORE OUR PRODUCTS
                </div>

                <Link
                  to="/Pages/CurtainExplorer"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <span>Curtains</span>
                  <FaArrowRight />
                </Link>

                <Link
                  to="/Pages/BlindsPage"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <span>Blinds</span>
                  <FaArrowRight />
                </Link>

                <Link
                  to="/Pages/Wallpapers"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <span>Wallpapers</span>
                  <FaArrowRight />
                </Link>

                <Link
                  to="/Pages/MosquitoMesh"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <span>Mosquito Meshes</span>
                  <FaArrowRight />
                </Link>

                <Link
                  to="/Pages/CeilingHangers"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <span>ceiling hangers</span>
                  <FaArrowRight />
                </Link>

                <Link
                  to="/Pages/Flooring"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <span>Flooring</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>

            {/* WALLPAPERS DROPDOWN */}
            <div
              className={`navbar-item services-item wallpaper-nav-item ${
                isWallpapersOpen ? "services-open" : ""
              }`}
            >
              <button
                type="button"
                className="services-button"
                onClick={toggleWallpapers}
                aria-expanded={isWallpapersOpen}
              >
                <span>Wallpapers</span>
                <FaChevronDown className="services-arrow" />
              </button>

              <div
                className={`dropdown-menu wallpaper-dropdown ${
                  isWallpapersOpen ? "show" : ""
                }`}
              >
                <div className="dropdown-heading">
                  WALLPAPER COLLECTIONS
                </div>

                <Link
                  to="/Pages/Wallpapers"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <FaImages />
                  <span>Wallpaper Home</span>
                  <FaArrowRight />
                </Link>

                <Link
                  to="/Pages/WallpaperCatalogue"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <FaImages />
                  <span>Explore PDF Catalogues</span>
                  <FaArrowRight />
                </Link>

                <Link
                  to="/Pages/WallpaperQuotation"
                  className="dropdown-link"
                  onClick={closeMenu}
                >
                  <FaCalculator />
                  <span>My Wallpaper Quotation</span>
                  <FaArrowRight />
                </Link>

                <div className="dropdown-divider"></div>

                <div className="dropdown-heading">
                  ADMINISTRATION
                </div>

                <Link
                  to="/Pages/WallpaperAdminLogin"
                  className="dropdown-link wallpaper-admin-link"
                  onClick={closeMenu}
                >
                  <FaUserShield />
                  <span>Admin Login</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>

            {/* ABOUT */}
            <div className="navbar-item">
              <NavLink
                to="/about"
                className={navLinkClass}
                onClick={closeMenu}
              >
                About
              </NavLink>
            </div>

            {/* FEEDBACK */}
            <div className="navbar-item">
              <NavLink
                to="/Feedback"
                className={navLinkClass}
                onClick={closeMenu}
              >
                Feedback
              </NavLink>
            </div>

            {/* CONTACT */}
            <div className="navbar-item">
              <NavLink
                to="/contact"
                className={navLinkClass}
                onClick={closeMenu}
              >
                Contact
              </NavLink>
            </div>

          </div>

          {/* ORDER REQUEST */}
          <div className="navbar-action">
            <Link
              to="/orderrequest"
              className="order-link"
              onClick={closeMenu}
            >
              <span>Order Request</span>
              <span className="order-link-icon">
                <FaArrowRight />
              </span>
            </Link>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      <div className="navbar-bottom-line"></div>
    </div>
  );
};

export default Navbar;
