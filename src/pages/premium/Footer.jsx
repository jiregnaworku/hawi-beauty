import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";

const socialLinks = [
  { icon: FaFacebookF, url: "https://facebook.com", label: "Facebook" },
  { icon: FaInstagram, url: "https://instagram.com", label: "Instagram" },
  { icon: FaTiktok, url: "https://tiktok.com", label: "TikTok" },
  { icon: FaYoutube, url: "https://youtube.com", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-premium-section text-premium-ivory py-12 reveal">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h4 className="font-display text-xl">Hawi Photography</h4>
          <p className="text-sm text-gray-400">
            Cinematic wedding & editorial photography
          </p>
        </div>

        <div className="flex gap-4">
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
                <Icon size={24} />
              </a>
            );
          })}
        </div>

        <div className="text-sm text-gray-400">
          © {new Date().getFullYear()} Hawi Photography
        </div>
      </div>
    </footer>
  );
}
