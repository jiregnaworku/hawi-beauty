import { Camera, Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Camera className="w-6 h-6 text-rose-600" />
              <p className="text-2xl font-bold text-white">Hawi Photography</p>
            </div>
            <p className="text-sm text-gray-400">
              Professional photography services for all your special occasions.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  Weddings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  Birthdays
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  Baby Showers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  Graduations
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  Packages
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-600 transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Get In Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>+251 9XX XXX XXX</span>
              </li>

              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>hello@hawiphotography.com</span>
              </li>

              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-600 flex-shrink-0 mt-1" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © {new Date().getFullYear()} Hawi Photography. All rights
              reserved.
            </p>

            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-gray-400 hover:text-rose-600 transition text-sm"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-rose-600 transition text-sm"
              >
                Terms of Service
              </a>

              <a
                href="https://www.facebook.com/hawi.habtamu.936707"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-rose-600 transition text-lg"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/hawi.hab"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-rose-600 transition text-lg"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.tiktok.com/@hawihabtamu12"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-rose-600 transition text-lg"
                aria-label="TikTok"
              >
                <FaTiktok />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
