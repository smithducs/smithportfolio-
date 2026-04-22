import { useState } from 'react';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

const Hero = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-pearl dark:bg-dm-bg pt-20 relative overflow-hidden transition-colors duration-300"
    >
      {/* Subtle background texture lines */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #1a1a1a 0px, #1a1a1a 1px, transparent 1px, transparent 80px)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* ── Text Content ── */}
          <div className="order-2 md:order-1">
            <motion.p
              {...fadeUp(0)}
              className="text-charcoal/40 dark:text-dm-muted font-sans font-medium mb-5 tracking-[0.2em] uppercase text-xs"
            >
              Web Developer &amp; Creative
            </motion.p>

            <motion.h1
              {...fadeUp(0.08)}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-charcoal dark:text-dm-text mb-6 leading-[1.08]"
            >
              John Smith
              <br />
              <span className="text-charcoal/35 dark:text-dm-muted">Alferez</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="text-charcoal/55 dark:text-dm-muted text-lg leading-relaxed max-w-md mb-10"
            >
              Multi-disciplinary creator from Tuburan, Cebu. I build web apps,
              shoot events, and manage brands online.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="flex flex-wrap gap-3"
            >
              <motion.a
                href="#projects"
                className="px-7 py-3.5 bg-charcoal dark:bg-dm-text text-pearl dark:text-dm-bg font-sans font-medium text-sm tracking-wide hover:bg-charcoal/85 dark:hover:bg-dm-text/90 transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                className="px-7 py-3.5 border border-charcoal/20 dark:border-dm-border text-charcoal dark:text-dm-text font-sans font-medium text-sm tracking-wide hover:border-charcoal/50 dark:hover:border-dm-muted transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-charcoal/20 dark:border-dm-border text-charcoal/70 dark:text-dm-muted font-sans font-medium text-sm tracking-wide hover:border-charcoal/40 dark:hover:border-dm-muted hover:text-charcoal dark:hover:text-dm-text transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                </svg>
                Download CV
              </motion.a>
            </motion.div>
          </div>

          {/* ── Profile Photo ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem] rounded-2xl overflow-hidden bg-warmgray dark:bg-dm-card">
                {!imageError ? (
                  <img
                    src="/profile.jpg"
                    alt="John Smith Alferez"
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-warmgray/60 dark:bg-dm-card">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-charcoal/8 dark:bg-dm-border flex items-center justify-center">
                        <svg className="w-10 h-10 text-charcoal/25 dark:text-dm-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <p className="text-charcoal/30 dark:text-dm-muted text-xs">profile.jpg</p>
                    </div>
                  </div>
                )}
              </div>
              {/* Offset decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-warmgray dark:border-dm-border rounded-2xl -z-10" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1"
        >
          <span className="text-charcoal/25 dark:text-dm-muted/50 text-[10px] tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-charcoal/20 dark:from-dm-muted/30 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
