'use client';

import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';

const partners = Array.from({ length: 16 }, (_, i) => i + 1);

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.03 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export function PartnersSection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="partners">
      {/* Section header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-meta-purple font-semibold">
          PARTNERS
        </span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">World-Class Partners</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Trusted by leading projects across the Web3 ecosystem
        </p>
      </div>

      {/* Partners grid */}
      <motion.div
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {partners.map((n) => (
          <motion.div
            key={n}
            className="aspect-square rounded-xl bg-meta-surface border border-meta-border flex flex-col items-center justify-center gap-1 hover:bg-meta-surface-hover hover:border-meta-border-strong transition-all duration-300 group cursor-default"
            variants={itemVariants}
          >
            <Building2 className="size-8 text-muted-foreground/30 group-hover:text-meta-purple/50 transition-colors" />
            <span className="text-[10px] text-muted-foreground/40 leading-none">
              Partner {n}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
