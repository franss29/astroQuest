"use client";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function TheSagaSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface-container-lowest relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="w-full md:w-1/2"
          >
            <motion.span variants={fadeUp} className="font-label text-[0.6875rem] tracking-[0.1em] text-secondary mb-2 block uppercase">
              LOGBOOK ENTRY: ALPHA
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-headline text-4xl text-on-surface mb-8">
              Pertahankan <span className="text-tertiary">Sumber Daya</span> Mars
            </motion.h2>
            <motion.p variants={fadeUp} className="font-body text-tertiary-fixed-dim mb-6 text-lg leading-relaxed">
              Planet Merah sedang diserang. Ras alien jahat mengincar kristal energi yang berharga. Sebagai Astro, tugasmu adalah menavigasi medan berbahaya, mengumpulkan sumber daya, dan mengusir penjajah sebelum terlambat.
            </motion.p>
            
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-6 mt-12">
              <div className="bg-surface-container p-6 border-l-4 border-primary hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-4xl text-primary mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>
                  rocket_launch
                </span>
                <h3 className="font-headline text-xl text-on-surface mb-2">Penjelajahan Epik</h3>
                <p className="font-body text-sm text-tertiary-fixed-dim">Temukan rahasia tersembunyi di permukaan planet yang keras.</p>
              </div>
              <div className="bg-surface-container p-6 border-l-4 border-secondary hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-4xl text-secondary mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>
                  security
                </span>
                <h3 className="font-headline text-xl text-on-surface mb-2">Pertahanan Aktif</h3>
                <p className="font-body text-sm text-tertiary-fixed-dim">Lawan musuh dengan taktik dan kecepatan reaksi.</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-square bg-surface-container-high rounded-none nebula-glow relative overflow-hidden border border-outline-variant/15 p-4 flex items-center justify-center">
              <img 
                alt="Abstract planet view" 
                className="w-full h-full object-cover opacity-70" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuALAAoXn4YdCItHNdtFT5vupV6gk5fWZUJ-HxftfEJipibdrmD-jADjFvgFz09DD90cqTkpTT4154YBNygW1wmrZPYJIOb8gi38lZX-qJ2yunoNAV40s72TbGRPScIlUQFY0REZPBy2XrNjtRl5SuWnM4LQfrBCPPVdmOvxPbj_OeTnVYnz1lwW1LC1pGUNPF5NclK-94P_cNZZEoMwPfuaSwdUqvYBZLrOb42IV4tdRgMwGL86EC8l00_bVphBKjG52Mp1N44t8YQ"
              />
              <div className="absolute inset-0 bg-surface/20 mix-blend-overlay"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
