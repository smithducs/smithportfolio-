import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  viewport: { once: true },
});

const photos = [
  'DSC_3867.jpg',
  'DSC_5318.jpg',
  'DSC_5760.jpg',
  'DSC_6104.jpg',
  'DSC_6743.jpg',
  'DSC_6753.jpg',
  'DSC_6842.jpg',
  'DSC_7015.jpg',
  'DSC_7391.jpg',
  'DSC_7454.jpg',
  'DSC_7521.jpg',
  'DSC_7594.jpg',
  'DSC_7599.jpg',
  'DSC_7602.jpg',
  'DSC_8045.jpg',
  'DSC_8074.jpg',
  'DSC_8380.jpg',
].map((f) => `/photos/${f}`);

const Photography = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = (e) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i - 1 + photos.length) % photos.length);
  };
  const next = (e) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i + 1) % photos.length);
  };

  return (
    <>
      <section id="photography" className="py-24 bg-pearl dark:bg-dm-bg transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <motion.div {...fadeUp(0)} className="mb-16">
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal dark:text-dm-text mb-4">
              Photography Work
            </h2>
            <div className="w-16 h-0.5 bg-charcoal/20 dark:bg-dm-border mb-4" />
            <p className="text-charcoal/50 dark:text-dm-muted max-w-xl">
              Event photography shot during OJT — weddings, portraits, and live coverage
              using Sony FX3, Sony A7 II, and Nikon DSLR.
            </p>
          </motion.div>

          {/* Masonry-style grid using CSS columns */}
          <motion.div
            {...fadeUp(0.06)}
            className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3"
          >
            {photos.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.03 + (i % 4) * 0.05,
                }}
                viewport={{ once: true }}
                className="break-inside-avoid mb-3 overflow-hidden group cursor-zoom-in border border-warmgray dark:border-dm-border hover:border-charcoal/30 dark:hover:border-dm-muted transition-colors"
                onClick={() => openLightbox(i)}
              >
                <img
                  src={src}
                  alt={`Photography work ${i + 1}`}
                  className="w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal/92 dark:bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-pearl/70 hover:text-pearl transition-colors"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <button
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl/60 hover:text-pearl transition-colors p-2"
              onClick={prev}
              aria-label="Previous photo"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={lightboxIndex}
                src={photos[lightboxIndex]}
                alt={`Photography work ${lightboxIndex + 1}`}
                className="max-w-4xl max-h-[88vh] w-full object-contain shadow-2xl"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-pearl/60 hover:text-pearl transition-colors p-2"
              onClick={next}
              aria-label="Next photo"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-pearl/40 text-xs tracking-widest">
              {lightboxIndex + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Photography;
