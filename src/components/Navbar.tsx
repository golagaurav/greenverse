
import { useState, useEffect } from "react";

import {
  Link,
  NavLink,
  type NavLinkProps,
} from "react-router-dom";

import { useLang } from "../context/LanguageContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { lang, toggleLang } = useLang();

  // Navigation menu items
  const menuItems = [
    { path: "/", en: "Home", hi: "होम" },
    { path: "/about", en: "About", hi: "हमारे बारे में" },
    { path: "/projects", en: "Projects", hi: "परियोजनाएँ" },
    { path: "/gallery", en: "Gallery", hi: "गैलरी" },
    { path: "/donate", en: "Donate", hi: "दान करें" },
    { path: "/contact", en: "Contact", hi: "संपर्क" },
  ];

  // Close mobile menu
  const closeMenu = () => {
    setOpen(false);
  };

  // Logo click - navigate home and scroll top
  const handleLogoClick = () => {
    closeMenu();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu using Escape key
  useEffect(() => {
    const handleKeyDown = (
      event: globalThis.KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Language toggle
  const handleLanguageToggle = () => {
    toggleLang();
    closeMenu();
  };

  // Navigation link styling
  const navLinkClass: NavLinkProps["className"] = ({
    isActive,
  }) =>
    `relative py-2 transition-all duration-300
    hover:text-yellow-300
    ${
      isActive
        ? "text-yellow-300 font-bold"
        : "text-white"
    }`;

  // Language button
  const languageButton = (
    <button
      type="button"
      onClick={handleLanguageToggle}
      aria-label="Change language"
      className="bg-white text-green-800 px-4 py-2
      rounded-full font-bold
      hover:bg-yellow-300 hover:scale-105
      transition-all duration-300"
    >
      {lang === "en" ? "हिंदी" : "EN"}
    </button>
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50
      text-white transition-all duration-300
      ${
        scrolled
          ? "bg-green-950/95 backdrop-blur-md shadow-lg py-3"
          : "bg-green-800 py-4"
      }`}
    >
      <div
        className="max-w-7xl mx-auto px-6
        flex justify-between items-center"
      >

        {/* Logo */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="text-xl sm:text-2xl
          font-bold tracking-wide
          hover:text-yellow-300
          transition-all duration-300"
        >
          🌱 Greenverse NGO
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">

          <div className="flex items-center gap-6 font-medium">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={navLinkClass}
              >
                {lang === "en" ? item.en : item.hi}
              </NavLink>
            ))}
          </div>

          {languageButton}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden text-3xl
          hover:text-yellow-300
          transition-colors duration-300"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`md:hidden bg-green-900
        px-6 flex flex-col gap-4
        transition-all duration-300 ease-in-out
        ${
          open
            ? "max-h-96 opacity-100 py-5"
            : "max-h-0 opacity-0 overflow-hidden py-0"
        }`}
      >
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={closeMenu}
            tabIndex={open ? 0 : -1}
            className={navLinkClass}
          >
            {lang === "en" ? item.en : item.hi}
          </NavLink>
        ))}

        {/* Mobile Language Button */}
        <div className="pt-2">
          {languageButton}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
