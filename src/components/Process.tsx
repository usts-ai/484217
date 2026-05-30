import React from 'react';
import { motion } from 'framer-motion';
import { processSteps } from '../data/mockData';

const Process: React.FC = () => (
  <section id="processus" className="relative py-20 sm:py-28 bg-[#0a0f1e] overflow-hidden">
    <div
      className="absolute inset-0 opacity-5"
      style={{
        backgroundImage:
          'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }}
    />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-[#40E0D0] text-sm font-semibold uppercase tracking-wider">
          Flux de travail
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
          De l idee au{' '}
          <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
            deploiement
          </span>
        </h2>
      </motion.div>

      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] -translate-y-1/2" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative group"
            >
              <div className="p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#40E0D0]/40 transition-all h-full">
                <motion.div
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center text-white font-bold text-lg mb-6 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {step.step}
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Process;
