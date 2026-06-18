import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaFacebook,
  FaGithub,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#0F1B3D] text-white">

      <div className="container-custom py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company */}
          <div>

            <h3 className="text-3xl font-bold">
              Syntax
            </h3>

            <p className="mt-5 text-slate-300 leading-relaxed">
              Building innovative software solutions that help
              businesses grow, automate processes and embrace
              digital transformation.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/10
                  flex
                  items-center
                  justify-center
                  hover:bg-[#243B7A]
                  transition
                "
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/10
                  flex
                  items-center
                  justify-center
                  hover:bg-[#243B7A]
                  transition
                "
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/10
                  flex
                  items-center
                  justify-center
                  hover:bg-[#243B7A]
                  transition
                "
              >
                <FaGithub />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h4 className="text-lg font-semibold">
              Quick Links
            </h4>

            <ul className="mt-5 space-y-3 text-slate-300">

              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-white">
                  About
                </Link>
              </li>

              <li>
                <Link to="/services" className="hover:text-white">
                  Services
                </Link>
              </li>

              <li>
                <Link to="/projects" className="hover:text-white">
                  Projects
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Services */}
          <div>

            <h4 className="text-lg font-semibold">
              Services
            </h4>

            <ul className="mt-5 space-y-3 text-slate-300">

              <li>Custom Software Development</li>
              <li>Web Development</li>
              <li>Mobile Applications</li>
              <li>Cloud Solutions</li>
              <li>Business Automation</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h4 className="text-lg font-semibold">
              Contact
            </h4>

            <ul className="mt-5 space-y-4 text-slate-300">

              <li className="flex gap-3">
                <FaMapMarkerAlt className="mt-1" />
                Addis Ababa, Ethiopia
              </li>

              <li className="flex gap-3">
                <FaEnvelope className="mt-1" />
                info@syntaxsoftwaresolutions.com
              </li>

              <li className="flex gap-3">
                <FaPhone className="mt-1" />
                +251 9XX XXX XXX
              </li>

            </ul>

          </div>

        </div>

        <div
          className="
            border-t
            border-white/10
            mt-16
            pt-8
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-4
          "
        >

          <p className="text-slate-400 text-sm">
            © 2026 Syntax Software Solutions. All rights reserved.
          </p>

          <p className="text-slate-500 text-sm">
            Designed & Developed by Syntax Software Solutions
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;