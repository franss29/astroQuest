"use client";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

export default function GallerySection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-label text-[0.6875rem] tracking-[0.1em] text-secondary mb-2 block uppercase">VISUAL ARCHIVE</span>
            <h2 className="font-headline text-4xl text-on-surface">Galeri <span className="text-tertiary">Misi</span></h2>
          </motion.div>
          
          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="hidden md:block px-6 py-2 border border-secondary/20 text-secondary hover:bg-secondary/10 font-headline text-sm transition-colors uppercase tracking-wider"
          >
            VIEW ALL LOGS
          </motion.button>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Gallery Item 1 */}
          <motion.div variants={itemVariants} className="group relative aspect-[4/3] overflow-hidden bg-surface-container-lowest border border-outline-variant/15">
            <img 
              alt="Nebula view" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100 mix-blend-screen" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-m_Hf9G6Frdl6Fi0Y1y9HpMtqYsQBhe1CO7mY11EV4PQcgsqvp-Mc1hE7QiYm3JdCPCuGMd0NKnRTjGgFY2uixoaZH2oFvDATvCIfnfcZ18SPJGYmam31m6dPUzYy0UC8NJ_IDnHDPGxsF7Vg6_HH7BOByFNBtfca-8rTDhy1QHHZfTlT9gN38uDggnSpaDMDAd2TBN18EYzXAbS70myh0Myw5yyRdq9UWv8YwiMrl7I_L96WA8K1NB00fBRc0N1hTy1N3Z3CwSU"
            />
            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-surface to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <span className="font-label text-xs text-secondary tracking-widest uppercase">Sector 7</span>
              <h4 className="font-headline text-on-surface text-lg">Purple Nebula</h4>
            </div>
          </motion.div>

          {/* Gallery Item 2 */}
          <motion.div variants={itemVariants} className="group relative aspect-[4/3] overflow-hidden bg-surface-container-lowest border border-outline-variant/15">
            <img 
              alt="Alien structure" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBatr9dFHrFkVXVhYxFjvELJ-KelGLsdy_3kgSITr_zxK9y-28XK2zdeuP6vSAhQUUMmsZhv_SnfxaFXzV6v_2ROlTc9RCAMl7g-qD3-nSuu6T9E0n5SyyJCNV3D3B9R6CFJrkP_o6TvA0lpm0R7pDmqJLiUxdFaR_lk2yVNPDqbzYDgiH3Uyvs9Pkhjduf2a_fzE9Z7GZgpWEPooXm_HOK_8HXBlp21vrb8ZSUIgUSzxexE-5dRofvOERziQb90a0loL7bdRGp74g"
            />
            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-surface to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <span className="font-label text-xs text-secondary tracking-widest uppercase">Threat Level: High</span>
              <h4 className="font-headline text-on-surface text-lg">Alien Outpost</h4>
            </div>
          </motion.div>

          {/* Gallery Item 3 */}
          <motion.div variants={itemVariants} className="group relative aspect-[4/3] overflow-hidden bg-surface-container-lowest border border-outline-variant/15">
            <div className="w-full h-full bg-surface-container-highest flex items-center justify-center transition-transform duration-700 group-hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary-container)_0%,transparent_70%)] opacity-20"></div>
              <img src="/settings.png" alt="Hazard Settings" className="w-16 h-16 object-contain animate-[spin_4s_linear_infinite]" />
            </div>
            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-surface to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <span className="font-label text-xs text-secondary tracking-widest uppercase">Hazard</span>
              <h4 className="font-headline text-on-surface text-lg">Rotating Saws</h4>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
