"use client";
import { motion } from "framer-motion";

export default function EducationalSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface-container-low border-t border-b border-outline-variant/10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2"
        >
          <span className="font-label text-[0.6875rem] tracking-[0.1em] text-secondary mb-2 block uppercase">KNOWLEDGE PROTOCOL</span>
          <h2 className="font-headline text-4xl text-on-surface mb-6">Uji <span className="text-tertiary">Pengetahuanmu</span></h2>
          <p className="font-body text-tertiary-fixed-dim mb-8 text-lg">
            Gamified Learning aktif. Kalahkan bos alien tidak hanya dengan senjata, tetapi dengan kecerdasan. Jawab pertanyaan trivia untuk mengaktifkan serangan kritikal.
          </p>

          <div className="bg-surface border border-outline-variant/30 p-6 relative">
            <div className="absolute -top-3 -left-3 bg-secondary text-surface font-headline font-bold px-2 py-1 text-xs">TERMINAL_Q1</div>
            <p className="font-headline text-on-surface mb-6 text-lg">Berapa jarak rata-rata dari Bumi ke Mars?</p>
            
            <div className="space-y-3">
              <button className="w-full text-left p-3 border border-outline-variant/20 hover:border-secondary hover:bg-secondary/10 transition-all font-body text-tertiary-fixed-dim hover:text-secondary group flex justify-between items-center">
                A. 225 Juta Kilometer
                <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </button>
              <button className="w-full text-left p-3 border border-outline-variant/20 hover:border-secondary hover:bg-secondary/10 transition-all font-body text-tertiary-fixed-dim hover:text-secondary group flex justify-between items-center">
                B. 50 Juta Kilometer
                <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <motion.div 
            animate={{ rotate: [3, -3, 3] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-64 h-64 bg-surface-container-highest border-2 border-primary/20 flex items-center justify-center p-4 nebula-glow"
          >
            <img src="/ujiPengetahuan.png" alt="Uji Pengetahuan" className="w-40 h-40 object-contain opacity-80" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
