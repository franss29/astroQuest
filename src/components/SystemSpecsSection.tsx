"use client";
import { motion } from "framer-motion";

export default function SystemSpecsSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface border-t border-outline-variant/10">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col md:flex-row items-center gap-4"
        >
          <h2 className="font-headline text-3xl font-bold text-on-surface tracking-wide">System <span className="text-secondary">Specs</span></h2>
          <div className="h-px bg-outline-variant/20 flex-grow w-full md:w-auto"></div>
          <span className="font-label text-[0.6875rem] text-tertiary uppercase tracking-widest">HARDWARE_CHECK_01</span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/20 border border-outline-variant/20">
          {/* Minimum Specs Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-surface-container-low p-8"
          >
            <h3 className="font-headline text-xl text-tertiary mb-6 uppercase flex items-center gap-2">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>memory</span>
              Minimum Hardware
            </h3>
            <div className="space-y-4">
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">OS</span>
                <span className="font-body text-sm text-on-surface">Windows 10 64-bit</span>
              </div>
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Processor</span>
                <span className="font-body text-sm text-secondary">Intel Core i5-6600K / AMD Ryzen 5 1600</span>
              </div>
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Memory</span>
                <span className="font-body text-sm text-on-surface">8 GB RAM</span>
              </div>
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Graphics</span>
                <span className="font-body text-sm text-secondary">NVIDIA GTX 1060 6GB / AMD RX 580 8GB</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Storage</span>
                <span className="font-body text-sm text-on-surface">45 GB available space</span>
              </div>
            </div>
          </motion.div>

          {/* Recommended Specs Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-surface-container p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-[50px] rounded-full pointer-events-none"></div>
            <h3 className="font-headline text-xl text-primary mb-6 uppercase flex items-center gap-2 relative z-10">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
              Recommended Hardware
            </h3>
            <div className="space-y-4 relative z-10">
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">OS</span>
                <span className="font-body text-sm text-on-surface">Windows 11 64-bit</span>
              </div>
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Processor</span>
                <span className="font-body text-sm text-secondary">Intel Core i7-9700K / AMD Ryzen 7 3700X</span>
              </div>
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Memory</span>
                <span className="font-body text-sm text-on-surface">16 GB RAM</span>
              </div>
              <div className="flex flex-col border-b border-outline-variant/10 pb-3">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Graphics</span>
                <span className="font-body text-sm text-secondary">NVIDIA RTX 3060 / AMD RX 6700 XT</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-[0.6875rem] text-tertiary-fixed-dim uppercase tracking-wider mb-1">Storage</span>
                <span className="font-body text-sm text-on-surface">45 GB available space (SSD Required)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
