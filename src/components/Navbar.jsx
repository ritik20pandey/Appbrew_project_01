// Corrected Navigation Component with CSS Filters
import React, { useState, useEffect } from "react";
import { GiHamburgerMenu } from "react-icons/gi";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [pastThreshold, setPastThreshold] = useState(false);
  const scrollThreshold = 760; // Use the specified value

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > scrollThreshold) {
        setPastThreshold(true);
      } else {
        setPastThreshold(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollThreshold]);

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 p-3 transition-colors duration-300 ease-in-out
        ${pastThreshold ? "bg-white shadow-lg" : "bg-transparent"}`}
    >
      <div className="flex items-center justify-between">
        {/* Logo with highlight after scroll */}
        <div className="relative top-8 ml-33">
          <div
            className={`inline-block transition-all duration-300 ease-in-out
              ${
                pastThreshold ? " p-1 rounded-md" : "" // no background/padding before //scroll bg-gray-200//
              }
            `}
          >
            <img
              src="https://cdn.prod.website-files.com/679630f35dce1b20dcba7777/689ca581121dd0a7fd555a4c_Logo%20Neutral%20White.svg"
              alt="Logo"
              className={`h-6 transition-filter duration-300 ease-in-out
                ${
                  pastThreshold
                    ? "invert" // Inverts the white logo to black
                    : ""
                }
              `}
            />
          </div>
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="lg:hidden">
          <button onClick={toggleMenu} aria-label="Toggle menu">
            <GiHamburgerMenu
              className={`${
                pastThreshold ? "text-black" : "text-white"
              } text-2xl transition-colors duration-300 ease-in-out`}
            />
          </button>
        </div>
      </div>

      {/* Menu Links */}
      <ul
        className={`${
          isMenuOpen ? "block" : "hidden"
        } lg:flex items-center justify-center space-x-6 mt-4 lg:mt-0`}
      >
        <li>
          <a
            href="#platform"
            className={`${
              pastThreshold ? "text-black" : "text-white"
            } py-2 px-4 block`}
          >
            Platform
          </a>
        </li>
        <li>
          <a
            href="#why-bitespeed"
            className={`${
              pastThreshold ? "text-black" : "text-white"
            } py-2 px-4 block`}
          >
            Why Bitespeed
          </a>
        </li>
        <li>
          <a
            href="#pricing"
            className={`${
              pastThreshold ? "text-black" : "text-white"
            } py-2 px-4 block`}
          >
            Pricing
          </a>
        </li>
        <li>
          <a
            href="#become-partner"
            className={`${
              pastThreshold ? "text-black" : "text-white"
            } py-2 px-4 block`}
          >
            Become a Partner
          </a>
        </li>
      </ul>

      {/* Action Buttons */}
      <div className="flex items-center justify-end mt-[-3%] mr-33 py-0 space-x-2">
        <a
          href="#login"
          className={`${
            pastThreshold
              ? "text-black bg-gray-200 border-gray-400 hover:bg-gray-300"
              : "text-white bg-[#1c1c1c] border border-gray-700 hover:bg-gray-800"
          } py-2 px-4 rounded-md shadow-md transition`}
        >
          Log In
        </a>
        <a
          href="#demo"
          className={`${
            pastThreshold
              ? "text-black bg-gradient-to-r from-[#358cfe] to-[#1c7bfe] border-blue-400 hover:from-[#1c7bfe] hover:to-[#0e64e6]"
              : "text-white bg-gradient-to-r from-[#358cfe] to-[#1c7bfe] border border-blue-400 hover:from-[#1c7bfe] hover:to-[#0e64e6]"
          } py-2 px-4 rounded-md shadow-md transition`}
        >
          Book A Demo
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
