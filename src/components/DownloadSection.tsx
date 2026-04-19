"use client";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function DownloadSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface-container-lowest border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-label text-[0.6875rem] tracking-[0.1em] text-secondary mb-2 block uppercase">DEPLOYMENT PROTOCOL</span>
          <h2 className="font-headline text-4xl text-on-surface">Download <span className="text-primary">Sequence</span></h2>
          <p className="font-body text-tertiary-fixed-dim mt-4 max-w-2xl mx-auto text-lg">
            Access the latest client payload. Ensure your hardware meets the minimum threshold before initiating transfer protocols.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Windows Client */}
          <motion.div variants={itemVariants} className="bg-surface-container-low border border-outline-variant/15 p-8 flex flex-col group relative overflow-hidden transition-all duration-300 hover:bg-surface-container">
            <div className="absolute top-0 right-0 p-2 opacity-5">
              <img src="/iconTerminal.png" alt="Terminal" className="w-16 h-16 object-contain" />
            </div>
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 bg-surface-container-highest flex items-center justify-center border border-secondary/20">
                <img src="/windowsClient.png" alt="Windows" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold uppercase text-on-surface">Windows Client</h3>
                <span className="font-label text-[0.6875rem] uppercase tracking-widest text-secondary opacity-70">VERSION 1.2.4</span>
              </div>
            </div>
            <p className="font-body text-sm text-tertiary-fixed-dim mb-8 flex-grow relative z-10">
              Optimized payload for Windows 10/11 environments. Includes latest DirectX drivers and performance patches.
            </p>
            <button className="w-full hero-gradient text-on-primary font-headline font-bold uppercase text-sm tracking-wider py-4 clip-hero-button hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,83,82,0.2)]">
              <span className="material-symbols-outlined text-lg">download</span>
              EXECUTE .EXE
            </button>
          </motion.div>

          {/* macOS Client */}
          <motion.div variants={itemVariants} className="bg-surface-container-low border border-outline-variant/15 p-8 flex flex-col group relative overflow-hidden transition-all duration-300 hover:bg-surface-container">
            <div className="absolute top-0 right-0 p-2 opacity-10">
              <img src="/iconTerminal.png" alt="Terminal Background" className="w-16 h-16 object-contain" />
            </div>
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 bg-surface-container-highest flex items-center justify-center border border-secondary/20">
                <img src="/macOsClient.png" alt="macOS" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold uppercase text-on-surface">macOS Client</h3>
                <span className="font-label text-[0.6875rem] uppercase tracking-widest text-secondary opacity-70">VERSION 1.2.4</span>
              </div>
            </div>
            <p className="font-body text-sm text-tertiary-fixed-dim mb-8 flex-grow relative z-10">
              Universal binary configured for Apple Silicon (M1/M2) and Intel architectures. 
            </p>
            <button className="w-full bg-surface-container-highest border border-secondary/30 text-secondary font-headline font-bold uppercase text-sm tracking-wider py-4 clip-hero-button hover:bg-secondary/10 active:scale-95 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">download</span>
              EXECUTE .DMG
            </button>
          </motion.div>

          {/* Linux Client */}
          <motion.div variants={itemVariants} className="bg-surface-container-low border border-outline-variant/15 p-8 flex flex-col group relative overflow-hidden transition-all duration-300 hover:bg-surface-container">
            <div className="absolute top-0 right-0 p-2 opacity-10">
              <img src="/iconTerminal.png" alt="Terminal Background" className="w-16 h-16 object-contain" />
            </div>
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-12 h-12 bg-surface-container-highest flex items-center justify-center border border-secondary/20">
                <img src="/linuxClient.png" alt="Linux" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold uppercase text-on-surface">Linux Client</h3>
                <span className="font-label text-[0.6875rem] uppercase tracking-widest text-secondary opacity-70">VERSION 1.2.0 (STABLE)</span>
              </div>
            </div>
            <p className="font-body text-sm text-tertiary-fixed-dim mb-8 flex-grow relative z-10">
              AppImage bundle for widespread distribution compatibility. Arch repository coming soon.
            </p>
            <button className="w-full bg-surface-container-highest border border-secondary/30 text-secondary font-headline font-bold uppercase text-sm tracking-wider py-4 clip-hero-button hover:bg-secondary/10 active:scale-95 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-lg">download</span>
              FETCH .APPIMAGE
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
