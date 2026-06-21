import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { name, github, linkedin, email } = portfolioData.personal;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="relative bg-[#030308] border-t border-white/[0.05] py-12 overflow-hidden">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[150px] w-[500px] rounded-full bg-neonPurple/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand/Logo */}
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-neonPurple to-neonCyan flex items-center justify-center font-bold text-darkBg text-sm">
            {name[0]}
          </span>
          <span className="text-sm font-semibold text-gray-400 tracking-wider">
            &copy; {new Date().getFullYear()} {name}. All Rights Reserved.
          </span>
        </div>

        {/* Quick Links */}
        <div className="flex items-center gap-6">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="text-xs font-semibold text-gray-500 hover:text-white transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Back to Top & Social Row */}
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {[
              { icon: <Github size={16} />, href: github },
              { icon: <Linkedin size={16} />, href: linkedin },
              { icon: <Mail size={16} />, href: `mailto:${email}` }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/[0.01] hover:bg-white/[0.05] border border-white/5 text-gray-500 hover:text-white transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg bg-gradient-to-r from-neonPurple/20 to-neonCyan/20 hover:from-neonPurple/40 hover:to-neonCyan/40 border border-neonCyan/20 text-white transition-all hover:scale-105 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={16} className="animate-bounce" />
          </button>
        </div>
      </div>
    </footer>
  );
}
