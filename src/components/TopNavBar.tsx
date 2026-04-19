"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function TopNavBar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-4 bg-[#190c2d]/80 backdrop-blur-xl border-b border-[#3c2e50] shadow-[0_0_50px_rgba(236,220,255,0.05)] rounded-none"
    >
      <div className="text-2xl font-bold tracking-tighter text-primary italic font-headline uppercase text-sm">
        ASTROQUEST
      </div>
      <div className="hidden md:flex gap-8">
        <Link
          className="font-headline uppercase tracking-wider text-sm text-tertiary-fixed-dim hover:text-secondary-fixed-dim transition-colors hover:bg-surface-variant active:scale-95 duration-150 p-2"
          href="#"
        >
          MISSION
        </Link>
        <Link
          className="font-headline uppercase tracking-wider text-sm text-tertiary-fixed-dim hover:text-secondary-fixed-dim transition-colors hover:bg-surface-variant active:scale-95 duration-150 p-2"
          href="#"
        >
          GAMEPLAY
        </Link>
        <Link
          className="font-headline uppercase tracking-wider text-sm text-tertiary-fixed-dim hover:text-secondary-fixed-dim transition-colors hover:bg-surface-variant active:scale-95 duration-150 p-2"
          href="#"
        >
          ACADEMY
        </Link>
        <Link
          className="font-headline uppercase tracking-wider text-sm text-tertiary-fixed-dim hover:text-secondary-fixed-dim transition-colors hover:bg-surface-variant active:scale-95 duration-150 p-2"
          href="#"
        >
          GALLERY
        </Link>
      </div>
      <motion.a
        href="/AstroQuest.rar"
        download="AstroQuest.rar"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="font-headline uppercase tracking-wider text-sm text-inverse-primary hover:bg-surface-variant p-2 transition-colors inline-block"
      >
        DOWNLOAD GAME
      </motion.a>
    </motion.nav>
  );
}
