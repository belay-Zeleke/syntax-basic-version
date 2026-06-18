import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../../assets/logo/syntax-logo.svg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="
    sticky
    top-0
    z-50
    bg-white/95
    backdrop-blur-md
    border-b

  "
    >
      <div className="container-custom">

        <div className="flex items-center justify-between h-12">

          <Link to="/">
            <img
              src={logo}
              alt="Syntax Software Solutions"
              className="h-12 w-auto"
            />
          </Link>

          <nav className="hidden md:flex gap-8">

            <Link
              to="/"
              className="
    text-slate-700
    hover:text-[#1C2A53]
    transition
  "
            >
              Home
            </Link>


            <Link
              to="/about"
              className="
    text-slate-700
    hover:text-[#1C2A53]
    transition
  "
            >
              About
            </Link>

            <Link
              to="/services"
              className="
    text-slate-700
    hover:text-[#1C2A53]
    transition
  "
            >
              Services
            </Link>

            <Link
              to="/projects"
              className="
    text-slate-700
    hover:text-[#1C2A53]
    transition
  "
            >
              Projects
            </Link>

            <Link
              to="/contact"
              className="
    text-slate-700
    hover:text-[#1C2A53]
    transition
  "
            >
              Contact
            </Link>

          </nav>

          <div className="hidden md:block">
            <Link
              to="/contact"
              className="
                bg-[#1C2A53]
                text-white
                px-6
                py-3
                rounded-lg
                 hover:scale-105
  transition
  font-medium
              "
            >
              Get Quote
            </Link>
          </div>

          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {isOpen && (
          <div className="md:hidden pb-6">

            <div className="flex flex-col gap-4">

              <Link to="/">Home</Link>

              <Link to="/about">About</Link>

              <Link to="/services">Services</Link>

              <Link to="/projects">Projects</Link>

              <Link to="/contact">Contact</Link>

            </div>

          </div>
        )}

      </div>
    </header>
  );
}

export default Navbar;