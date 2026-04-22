import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  viewport: { once: true },
});

const adminScreenshots = [
  '/projects/admin/Screenshot 2026-04-22 233516.png',
  '/projects/admin/Screenshot 2026-04-22 233553.png',
  '/projects/admin/Screenshot 2026-04-22 233613.png',
  '/projects/admin/Screenshot 2026-04-22 233624.png',
  '/projects/admin/Screenshot 2026-04-22 233639.png',
  '/projects/admin/Screenshot 2026-04-22 233706.png',
  '/projects/admin/Screenshot 2026-04-22 233727.png',
];

const userScreenshots = [
  '/projects/user/Screenshot 2026-04-22 233848.png',
  '/projects/user/Screenshot 2026-04-22 233906.png',
  '/projects/user/Screenshot 2026-04-22 233923.png',
  '/projects/user/Screenshot 2026-04-22 233935.png',
  '/projects/user/Screenshot 2026-04-22 234103.png',
];

const projects = [
  {
    title: 'EntrepreNurture',
    subtitle: 'Admin Panel',
    description:
      'The admin dashboard for the Business Incubation Toolkit. Manages entrepreneur accounts, monitors progress tracking, handles certificate generation, and oversees all financial tools and learning modules across the platform.',
    tags: ['Laravel 11', 'MySQL', 'Bootstrap 5', 'PHP'],
    type: 'Web Application',
    images: adminScreenshots,
  },
  {
    title: 'EntrepreNurture',
    subtitle: 'User Panel',
    description:
      'The entrepreneur-facing portal. Users access financial calculators, complete learning modules, track their business progress milestones, and download certificates upon completion of the incubation program.',
    tags: ['Laravel 11', 'MySQL', 'Bootstrap 5', 'PHP'],
    type: 'Web Application',
    images: userScreenshots,
  },
];

const Carousel = ({ images, title }) => {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = (e) => {
    e.stopPropagation();
    setCurrent((c) => (c - 1 + images.length) % images.length);
  };
  const next = (e) => {
    e.stopPropagation();
    setCurrent((c) => (c + 1) % images.length);
  };

  return (
    <>
      <div className="relative group/carousel bg-warmgray/20 dark:bg-dm-card overflow-hidden">
        <div className="aspect-video overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={images[current]}
              alt={`${title} screenshot ${current + 1}`}
              className="w-full h-full object-cover object-top cursor-zoom-in"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightbox(true)}
            />
          </AnimatePresence>
        </div>

        {/* Prev / Next */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-charcoal/60 dark:bg-dm-bg/70 text-pearl opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-charcoal dark:hover:bg-dm-bg"
              aria-label="Previous screenshot"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-charcoal/60 dark:bg-dm-bg/70 text-pearl opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-charcoal dark:hover:bg-dm-bg"
              aria-label="Next screenshot"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Dot indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                i === current ? 'bg-pearl' : 'bg-pearl/40'
              }`}
              aria-label={`Go to screenshot ${i + 1}`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="absolute top-2 right-2 bg-charcoal/60 dark:bg-dm-bg/70 text-pearl text-[10px] px-2 py-0.5 tracking-widest">
          {current + 1} / {images.length}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal/90 dark:bg-black/92 flex items-center justify-center p-4"
            onClick={() => setLightbox(false)}
          >
            <button
              className="absolute top-4 right-4 text-pearl/70 hover:text-pearl transition-colors"
              onClick={() => setLightbox(false)}
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-pearl/70 hover:text-pearl transition-colors p-2"
              onClick={prev}
              aria-label="Previous"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <motion.img
              key={current}
              src={images[current]}
              alt={`${title} screenshot ${current + 1}`}
              className="max-w-5xl max-h-[85vh] w-full object-contain shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-pearl/70 hover:text-pearl transition-colors p-2"
              onClick={next}
              aria-label="Next"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-pearl/50 text-xs tracking-widest">
              {current + 1} / {images.length} — click outside to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-dm-surface transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <motion.div {...fadeUp(0)} className="mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal dark:text-dm-text mb-4">
            Projects
          </h2>
          <div className="w-16 h-0.5 bg-charcoal/20 dark:bg-dm-border" />
        </motion.div>

        <div className="space-y-10">
          {projects.map((project, index) => (
            <motion.div
              key={`${project.title}-${project.subtitle}`}
              {...fadeUp(0.08 + index * 0.1)}
              className="border border-warmgray dark:border-dm-border hover:border-charcoal/20 dark:hover:border-dm-muted transition-colors"
            >
              <div className="grid lg:grid-cols-2">
                {/* Screenshot carousel */}
                <div className="border-b lg:border-b-0 lg:border-r border-warmgray dark:border-dm-border">
                  <Carousel images={project.images} title={`${project.title} ${project.subtitle}`} />
                </div>

                {/* Details */}
                <div className="p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-charcoal/35 dark:text-dm-muted block mb-1">
                          {project.type}
                        </span>
                        <h3 className="font-serif text-2xl font-semibold text-charcoal dark:text-dm-text leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-charcoal/45 dark:text-dm-muted text-sm mt-0.5">{project.subtitle}</p>
                      </div>
                      <span className="shrink-0 text-[10px] uppercase tracking-widest text-charcoal/30 dark:text-dm-muted border border-warmgray dark:border-dm-border px-3 py-1">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="text-charcoal/60 dark:text-dm-muted leading-relaxed mt-5 mb-6 text-sm">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-pearl dark:bg-dm-bg text-charcoal/55 dark:text-dm-muted text-xs border border-warmgray dark:border-dm-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
