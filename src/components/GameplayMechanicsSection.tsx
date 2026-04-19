"use client";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function GameplayMechanicsSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-label text-[0.6875rem] tracking-[0.1em] text-secondary mb-2 block uppercase">SYSTEM DIAGNOSTICS</span>
          <h2 className="font-headline text-4xl text-on-surface">Gameplay <span className="text-primary">Klasik & Menantang</span></h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Controls */}
          <motion.div variants={cardVariants} className="bg-surface-container-low p-8 border border-outline-variant/15 hover:bg-surface-container transition-colors duration-300">
            <div className="h-40 flex items-center justify-center mb-6">
              <div className="grid grid-cols-3 gap-2">
                <div></div>
                <div className="w-12 h-12 bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center font-headline text-xl text-secondary font-bold hover:bg-secondary/10 cursor-default transition-colors">W</div>
                <div></div>
                <div className="w-12 h-12 bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center font-headline text-xl text-secondary font-bold hover:bg-secondary/10 cursor-default transition-colors">A</div>
                <div className="w-12 h-12 bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center font-headline text-xl text-secondary font-bold hover:bg-secondary/10 cursor-default transition-colors">S</div>
                <div className="w-12 h-12 bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center font-headline text-xl text-secondary font-bold hover:bg-secondary/10 cursor-default transition-colors">D</div>
              </div>
            </div>
            <h3 className="font-headline text-2xl text-on-surface mb-3 border-b border-surface-container-highest pb-2">Kontrol Presisi</h3>
            <p className="font-body text-tertiary-fixed-dim">Gerakan presisi pixel sempurna menggunakan skema WASD klasik untuk manuver taktis.</p>
          </motion.div>

          {/* Health */}
          <motion.div variants={cardVariants} className="bg-surface-container-low p-8 border border-outline-variant/15 hover:bg-surface-container transition-colors duration-300">
            <div className="h-40 flex items-center justify-center mb-6">
              <motion.img 
                animate={{ scale: [1, 1.05, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }} 
                src="/statusVital.png" 
                alt="Status Vital Bar" 
                className="max-h-20 object-contain drop-shadow-[0_0_15px_rgba(255,83,82,0.5)]" 
              />
            </div>
            <h3 className="font-headline text-2xl text-on-surface mb-3 border-b border-surface-container-highest pb-2">Status Vital</h3>
            <p className="font-body text-tertiary-fixed-dim">Pantau kesehatanmu. Setiap benturan dengan alien mengurangi energimu secara drastis.</p>
          </motion.div>

          {/* Checkpoint */}
          <motion.div variants={cardVariants} className="bg-surface-container-low p-8 border border-outline-variant/15 hover:bg-surface-container transition-colors duration-300">
            <div className="h-40 flex items-center justify-center mb-6">
              <motion.img 
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                src="/flag.png" 
                alt="Checkpoint Flag" 
                className="max-h-24 object-contain drop-shadow-[0_0_15px_rgba(0,244,254,0.5)]" 
              />
            </div>
            <h3 className="font-headline text-2xl text-on-surface mb-3 border-b border-surface-container-highest pb-2">Titik Simpan</h3>
            <p className="font-body text-tertiary-fixed-dim">Amankan progres misimu dengan mencapai bendera checkpoint yang tersebar di sektor musuh.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
