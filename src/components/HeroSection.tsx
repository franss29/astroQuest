"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <header className="relative w-full h-[819px] flex items-center justify-center overflow-hidden border-b-[0px] border-surface-variant">
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          alt="Space hero overlooking Mars landscape"
          className="w-full h-full object-cover opacity-40"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcqYvmIc7giyTTq6GBtwBr-S005C4B6pKvhsUgXOG83vtvSeBkILXcxjIng8LEgocyyJqu_a583xca5q-3OFOlHfLYJ8hal-wghXRSXLCKWJTBC6SzWIW9igSHWzXNPEk24t42fbdkNQO73RQB-RA4NWB-qtA_d7yP3chubxJYqtnS3I9h4sjEjaDlw0LsJnuDfCE0T54JKuU6sxViSFq-qOW0AuR_JZlymtVCqH1QWlFzg72hymbJahIH3CxQQni99U_oeFS8I3A"
        />
        <div className="absolute inset-0 bg-surface/60 backdrop-blur-sm"></div>
      </motion.div>
      <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-label text-[0.6875rem] tracking-[0.1em] text-secondary mb-4 block uppercase"
        >
          INITIALIZING SEQUENCE 001
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-headline text-5xl md:text-7xl font-bold text-on-surface mb-6 leading-tight"
        >
          Misi ke <br />
          <span className="text-primary">Planet Merah</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="font-body text-xl text-tertiary-fixed-dim mb-10 max-w-2xl"
        >
          Jadilah Pahlawan Galaksi & Lawan Invasi Alien! Sebuah petualangan retro-futuristik menanti di ufuk kosmos.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          whileHover={{ scale: 1.05, opacity: 0.9 }}
          whileTap={{ scale: 0.95 }}
          className="hero-gradient text-on-primary font-headline text-xl font-bold py-4 px-12 clip-hero-button shadow-[0_0_30px_rgba(255,83,82,0.4)]"
        >
          START MISSION
        </motion.button>
      </div>
    </header>
  );
}
