import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/mockData';

const Stats: React.FC = () => (
  <section className="relative py-16 sm:py-20 bg-[#0a0f1e] border-y border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#40E0D0]/30 transition-colors group"
          >
            <motion.p
              className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent"
              whileInView={{ scale: [0.5, 1.1, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {stat.value}
              {stat.suffix}
            </motion.p>
            <p className="text-white/50 text-sm mt-2 group-hover:text-white/70 transition-colors">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
