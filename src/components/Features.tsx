import React from 'react';
import { motion } from 'framer-motion';
import { features } from '../data/mockData';
import { iconMap } from './icons/FeatureIcons';

const Features: React.FC = () => (
  <section id="fonctionnalites" className="relative py-20 sm:py-28 bg-[#0a0f1e] overflow-hidden">
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#007BFF]/10 rounded-full blur-[150px]" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-[#40E0D0] text-sm font-semibold uppercase tracking-wider">
          Fonctionnalites principales
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
          Une app complete,{' '}
          <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
            prete a scaler
          </span>
        </h2>
        <p className="text-white/50 max-w-2xl mx-auto text-lg">
          Authentification, navigation interactive et notifications push pour une experience
          utilisateur fluide sur iOS et Android.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, i) => {
          const Icon = iconMap[feature.icon];
          return (
            <motion.article
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-white/20 overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at top, ${feature.color}20, transparent 70%)`,
                }}
              />
              <div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                {Icon && <Icon className="w-7 h-7" color={feature.color} />}
              </div>
              <h3 className="relative text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="relative text-white/50 leading-relaxed">{feature.description}</p>
              <motion.div
                className="relative mt-6 h-0.5 rounded-full origin-left"
                style={{ backgroundColor: feature.color }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              />
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Features;
