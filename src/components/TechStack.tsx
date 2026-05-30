import React from 'react';
import { motion } from 'framer-motion';
import { stackItems, teamImage } from '../data/mockData';

const TechStack: React.FC = () => (
  <section id="stack" className="relative py-20 sm:py-28 bg-[#060a14] overflow-hidden">
    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#7B1FA2]/15 rounded-full blur-[120px]" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[#40E0D0] text-sm font-semibold uppercase tracking-wider">
            Stack technique
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Technologies{' '}
            <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
              modernes
            </span>
          </h2>
          <p className="text-white/50 text-lg mb-8 leading-relaxed">
            Flutter pour le frontend mobile, Node.js ou Firebase cote backend, avec Firestore
            ou MongoDB pour des performances optimales et une securite renforcee.
          </p>

          <div className="space-y-4">
            {stackItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#007BFF]/40 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#007BFF]/30 to-[#7B1FA2]/30 flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-sm">
                    {item.name.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-white font-semibold">{item.name}</h3>
                    <span className="text-[10px] uppercase tracking-wider text-[#40E0D0] px-2 py-0.5 rounded-full bg-[#40E0D0]/10">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-white/40 text-sm truncate">{item.desc}</p>
                </div>
                <motion.div
                  className="ml-auto w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/40 group-hover:border-[#40E0D0] group-hover:text-[#40E0D0] transition-colors shrink-0"
                  whileHover={{ rotate: 90 }}
                >
                  +
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/10">
            <img
              src={teamImage}
              alt="Equipe de developpement"
              className="w-full h-[300px] sm:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060a14] via-[#060a14]/40 to-transparent" />
          </div>

          <motion.div
            className="absolute -bottom-6 -left-4 sm:left-4 right-4 sm:right-auto sm:w-72 p-5 rounded-2xl bg-[#0a0f1e]/95 backdrop-blur-xl border border-white/10 shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/60 text-sm">Performance app</span>
              <span className="text-[#4CAF50] text-sm font-semibold">+24%</span>
            </div>
            <div className="flex items-end gap-1 h-16">
              {[40, 65, 45, 80, 55, 90, 70, 95].map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-[#007BFF] to-[#40E0D0]"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.5 }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="absolute -top-4 -right-4 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white text-sm font-medium shadow-lg"
            animate={{ rotate: [0, 2, 0, -2, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            APIs RESTful
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default TechStack;
