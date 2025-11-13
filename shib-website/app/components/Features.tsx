'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      title: 'Lightning Fast',
      description: 'Experience instant transactions with our cutting-edge blockchain technology.',
      gradient: 'from-[#ff6b35] to-[#ff8c5a]',
    },
    {
      title: 'Secure & Safe',
      description: 'Military-grade encryption ensures your assets are protected at all times.',
      gradient: 'from-[#00d4ff] to-[#0099cc]',
    },
    {
      title: 'Low Fees',
      description: 'Enjoy minimal transaction costs that make crypto accessible to everyone.',
      gradient: 'from-[#ff6b35] to-[#ff8c5a]',
    },
    {
      title: 'Community Driven',
      description: 'Built by the community, for the community. Your voice matters here.',
      gradient: 'from-[#00d4ff] to-[#0099cc]',
    },
    {
      title: 'Decentralized',
      description: 'True decentralization means no single point of failure or control.',
      gradient: 'from-[#ff6b35] to-[#ff8c5a]',
    },
    {
      title: 'Scalable',
      description: 'Built to handle millions of transactions without compromising speed.',
      gradient: 'from-[#00d4ff] to-[#0099cc]',
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-[#0a0e27] to-[#1a1f3a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#ff6b35] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#00d4ff] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-[#ff6b35]">SHIBCOIN</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover the features that make us the leading choice for crypto enthusiasts worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 group-hover:border-[#ff6b35]/50 transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}>
                  <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
