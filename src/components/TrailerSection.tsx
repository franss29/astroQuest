"use client";
import { motion } from "framer-motion";

export default function TrailerSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface-container-highest border-t border-outline-variant/10">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-label text-[0.6875rem] tracking-[0.1em] text-secondary mb-2 block uppercase">INCOMING TRANSMISSION</span>
          <h2 className="font-headline text-4xl text-on-surface">Gameplay <span className="text-tertiary">Transmission</span></h2>
          <p className="font-body text-tertiary-fixed-dim mt-4 max-w-2xl mx-auto text-lg">
            Saksikan langsung mekanik penuh aksi (Action-Packed Mechanics) dan nikmati pesona seni piksel menawan (Charming Pixel Art) dalam transmisi terbaru dari garis depan.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-video bg-surface-container-lowest border border-outline-variant/30 p-2 cursor-pointer group shadow-[0_0_40px_rgba(0,244,254,0.1)]"
        >
          <div className="absolute -top-3 left-4 bg-surface px-2 border border-outline-variant/30 text-secondary font-label text-xs tracking-wider z-20">REC_001.MP4</div>
          <div className="absolute top-4 right-4 flex gap-1 z-30">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          </div>
          
          <div className="relative w-full h-full bg-surface-container overflow-hidden flex items-center justify-center border border-outline-variant/15">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover opacity-80 mix-blend-lighten group-hover:scale-105 transition-transform duration-700"
              src="/AstroGameplay.mp4"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
