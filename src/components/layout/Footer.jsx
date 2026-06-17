function Footer() {
  return (
    <footer className="bg-[#1C2A53] text-white py-16">
      <div className="container-custom">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-2xl font-bold">
              Syntax
            </h3>

            <p className="mt-4 text-slate-300">
              Building the digital future of Ethiopia.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">
              Services
            </h4>

            <ul className="mt-4 space-y-2 text-slate-300">
              <li>Web Development</li>
              <li>Mobile Development</li>
              <li>Cloud Solutions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">
              Contact
            </h4>

            <ul className="mt-4 space-y-2 text-slate-300">
              <li>Addis Ababa, Ethiopia</li>
              <li>info@syntaxsoftwaresolution.com</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-slate-400">
          © 2026 Syntax Software Solutions. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;