import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";

const socialLinks = [
  {
    icon: FaFacebookF,
    url: "https://www.facebook.com/hawi.habtamu.936707",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    url: "https://www.instagram.com/hawi.hab/",
    label: "Instagram",
  },
  { icon: FaTiktok, url: "https://www.tiktok.com/@waliif133", label: "TikTok" },
  {
    icon: FaYoutube,
    url: "https://www.youtube.com/@hawihabtamu5798",
    label: "YouTube",
  },
];

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#categories", label: "Categories" },
  { href: "#packages", label: "Packages" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-premium-section text-premium-ivory py-12 reveal">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h4 className="font-display text-xl">Hawi Photography</h4>
            <p className="text-sm text-gray-400 mt-2">
              Cinematic wedding & editorial photography
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-2 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-400 hover:text-premium-gold transition-colors duration-300 hover:underline underline-offset-4"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              className="mt-2 font-semibold text-premium-gold hover:underline underline-offset-4 transition-colors duration-300"
            >
              Book Now →
            </a>
          </div>
        </div>

        <div className="flex gap-5">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-premium-ivory hover:text-premium-gold transition-colors duration-300"
              >
                <Icon size={22} />
              </a>
            );
          })}
        </div>

        <div className="text-sm text-gray-500">
          © {new Date().getFullYear()} Hawi Photography. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
