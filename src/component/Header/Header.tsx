import { Link, useNavigate } from "react-router-dom"
import logo from "../../photo/home/logo.png"
import { useEffect, useState } from "react";

function Header() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const nav = useNavigate();

  useEffect((): (() => void) => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 10); // لو نزل أكتر من 10px
    };

    window.addEventListener("scroll", handleScroll);

    return (): void => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (path: string): void => {
    nav(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false); // Close mobile menu after navigation
  };

  const toggleMobileMenu = (): void => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header 
      className={`transition-all duration-300 py-3 px-4 sm:px-6 lg:px-10 flex justify-between items-center shadow-sm shadow-blue-900/50 fixed top-0 left-0 w-full z-[100] ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div 
        className="flex justify-center items-center cursor-pointer" 
        onClick={() => handleNavClick("/")}
      >
        <img src={logo} alt="Shirmp Zone Logo" className="w-10 sm:w-12 md:w-[50px]" />
        <b className="text-xl sm:text-2xl lg:text-3xl text-blue-900 font-dancing ml-2">
          Shirmp Zone
        </b>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block">
        <ul className="flex justify-between items-center gap-4 lg:gap-6">
          <li 
            onClick={() => handleNavClick("/")}
            className="text-lg lg:text-xl font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 cursor-pointer"
          >
            <Link to="/">Home</Link>
          </li>
          <li 
            onClick={() => handleNavClick("/menu")}
            className="text-lg lg:text-xl font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 cursor-pointer"
          >
            <Link to="menu">Menu</Link>
          </li>
          <li 
            onClick={() => handleNavClick("/about")}
            className="text-lg lg:text-xl font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 cursor-pointer"
          >
            <Link to="about">About</Link>
          </li>
          <li 
            onClick={() => handleNavClick("/contact")}
            className="text-lg lg:text-xl font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 cursor-pointer"
          >
            <Link to="contact">Contact</Link>
          </li>
        </ul>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <span 
          className={`block w-6 h-0.5 bg-blue-900 transition-all duration-300 ${
            mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
          }`}
        ></span>
        <span 
          className={`block w-6 h-0.5 bg-blue-900 transition-all duration-300 ${
            mobileMenuOpen ? 'opacity-0' : ''
          }`}
        ></span>
        <span 
          className={`block w-6 h-0.5 bg-blue-900 transition-all duration-300 ${
            mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
          }`}
        ></span>
      </button>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200">
          <nav className="py-4">
            <ul className="flex flex-col space-y-4 px-6">
              <li>
                <button
                  onClick={() => handleNavClick("/")}
                  className="w-full text-left text-lg font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 py-2"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick("/menu")}
                  className="w-full text-left text-lg font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 py-2"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick("/about")}
                  className="w-full text-left text-lg font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 py-2"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick("/contact")}
                  className="w-full text-left text-lg font-semibold uppercase text-blue-900 transition duration-200 ease-linear hover:text-orange-600 py-2"
                >
                  Contact
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header