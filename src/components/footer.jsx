import { FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn, FaGlobe } from 'react-icons/fa6';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="w-full bg-[#93C5FD] border-t-2 border-[#64B5F6]">
      <div className="py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Contact */}
          <div className="flex flex-col gap-5">
            <h2 className="text-[#1976D2] text-xl font-semibold">Contact Us</h2>

            <div className="flex items-center gap-4 text-slate-700">
              <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center text-white">
                <FaInstagram />
              </div>
              <span className="text-sm">Dz_Stagiaire</span>
            </div>

            <div className="flex items-center gap-4 text-slate-700">
              <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center text-white">
                <FaFacebookF />
              </div>
              <span className="text-sm">Dz Stagiaire</span>
            </div>

            <div className="flex items-center gap-4 text-slate-700">
              <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center text-white">
                <FaXTwitter />
              </div>
              <span className="text-sm">Dz_Stagiaire</span>
            </div>
          </div>

          {/* Infos */}
          <div className="flex flex-col gap-5 md:pt-10">
            <div className="flex items-center gap-4 text-slate-700">
              <div className="w-8 h-8 rounded-md border border-slate-400/40 flex items-center justify-center">
                <MdEmail />
              </div>
              <span className="text-sm">example@estin.dz</span>
            </div>

            <div className="flex items-center gap-4 text-slate-700">
              <div className="w-8 h-8 rounded-md border border-slate-400/40 flex items-center justify-center">
                <MdPhone />
              </div>
              <span className="text-sm">+213-XXX-XXX-XXX</span>
            </div>

            <div className="flex items-center gap-4 text-slate-700">
              <div className="w-8 h-8 rounded-md border border-slate-400/40 flex items-center justify-center">
                <MdLocationOn />
              </div>
              <span className="text-sm">Amizour, Bejaia, Algeria</span>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center md:justify-end gap-3">
            <a
              href="#"
              target="_blank"
              className="w-9 h-9 rounded-full bg-blue-200 flex items-center justify-center text-white"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              target="_blank"
              className="w-9 h-9 rounded-full bg-blue-200 flex items-center justify-center text-white"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              target="_blank"
              className="w-9 h-9 rounded-full bg-blue-200 flex items-center justify-center text-white"
            >
              <FaGlobe />
            </a>

            <a
              href="#"
              target="_blank"
              className="w-9 h-9 rounded-full bg-blue-200 flex items-center justify-center text-white"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="#"
              target="_blank"
              className="w-9 h-9 rounded-full bg-blue-200 flex items-center justify-center text-white"
            >
              <FaXTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className="w-full bg-white text-center text-sm text-slate-600 py-3">
        © {new Date().getFullYear()} Dz Stagiaire. All rights reserved.
      </div>
    </footer>
  );
}
