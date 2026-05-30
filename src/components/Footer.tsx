import React from 'react';
import { motion } from 'framer-motion';
import { navLinks } from '../data/mockData';

const socialLinks = [
  { name: 'LinkedIn', href: '#', icon: 'in' },
  { name: 'Twitter', href: '#', icon: 'X' },
  { name: 'GitHub', href: '#', icon: 'GH' },
  { name: 'Dribbble', href: '#', icon: 'Dr' },
];

const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060a14] border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#007BFF]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7B1FA2]/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center">
                <span className="text-white font-bold">FL</span>
              </div>
              <span className="text-white font-semibold text-xl">
                Flutter<span className="text-[#40E0D0]">Agency</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Agence francaise specialisee dans le developpement d applications mobiles
              iOS et Android en Dart et Flutter.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <motion.button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-white/50 hover:text-[#40E0D0] text-sm transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {['Mentions legales', 'Politique de confidentialite', 'CGU', 'Cookies'].map(
                (item) => (
                  <li key={item}>
                    <motion.a
                      href="#"
                      className="text-white/50 hover:text-[#40E0D0] text-sm transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {item}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Reseaux</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/10 transition-all text-xs font-bold"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm text-center sm:text-left">
            2026 FlutterAgency. Tous droits reserves. Agence basee en France.
          </p>
          <motion.div
            className="flex items-center gap-2 text-sm text-white/40"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
            Disponible pour nouveaux projets
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
