import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => (
  <section id="contact" className="relative py-20 sm:py-28 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/20 via-[#0a0f1e] to-[#7B1FA2]/20" />
    <div className="absolute inset-0 backdrop-blur-3xl" />

    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="p-8 sm:p-12 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4CAF50]/20 border border-[#4CAF50]/30 mb-6"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
          <span className="text-[#4CAF50] text-sm font-medium">Places limitees ce trimestre</span>
        </motion.div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Pret a lancer votre{' '}
          <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
            application Flutter
          </span>{' '}
          ?
        </h2>

        <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
          Collaborons exclusivement avec des agences francaises. Cahier des charges etabli,
          delais serres, resultats garantis.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            type="button"
            className="px-10 py-4 rounded-full text-white font-semibold bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] shadow-xl shadow-[#007BFF]/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Demander un devis
          </motion.button>
          <motion.button
            type="button"
            className="px-10 py-4 rounded-full text-white font-semibold border border-white/20 hover:bg-white/5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Planifier un appel
          </motion.button>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/40 text-sm">
          <span>Paris, France</span>
          <span>|</span>
          <span>contact@flutteragency.fr</span>
          <span>|</span>
          <span>+33 1 00 00 00 00</span>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Contact;
