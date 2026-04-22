import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  viewport: { once: true },
});

const topCards = [
  {
    title: 'Web Developer',
    subtitle: 'Capstone Project',
    description:
      'Built EntrepreNurture, a Business Incubation Toolkit using Laravel 11, MySQL, and Bootstrap 5. Helping local entrepreneurs with financial tools, progress tracking, and learning modules.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    tags: ['Laravel 11', 'MySQL', 'Bootstrap 5'],
  },
  {
    title: 'Multimedia Specialist',
    subtitle: 'OJT',
    description:
      'Event and wedding photographer and videographer. Skilled in post-processing and cinematic video editing using professional creative software.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    tags: ['Lightroom Classic', 'Photoshop', 'CapCut', 'DaVinci Resolve'],
  },
];

const stats = [
  { label: 'Total Views', value: 195, suffix: 'M+', sub: 'in 28 days' },
  { label: 'Views in 7 Days', value: 60, suffix: 'M+', sub: 'single burst' },
  { label: 'FB Earnings', value: 100, suffix: '$+', sub: 'monetized' },
  { label: 'Pages Managed', value: 20, suffix: '+', sub: 'active pages' },
];

const fbPhotos = [
  '/fb photos/Screenshot 2026-04-23 001900.png',
  '/fb photos/Screenshot 2026-04-23 002929.png',
  '/fb photos/Screenshot 2026-04-23 003007.png',
  '/fb photos/Screenshot 2026-04-23 003151.png',
];

// Animated counter — counts up when the element enters the viewport
const Counter = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const steps = 50;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

const FbLightbox = ({ photos }) => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openAt = (i) => { setIndex(i); setOpen(true); };
  const close = () => setOpen(false);
  const prev = (e) => { e.stopPropagation(); setIndex((i) => (i - 1 + photos.length) % photos.length); };
  const next = (e) => { e.stopPropagation(); setIndex((i) => (i + 1) % photos.length); };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
        {photos.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.05 + i * 0.07 }}
            viewport={{ once: true }}
            className="overflow-hidden border border-warmgray dark:border-dm-border hover:border-charcoal/30 dark:hover:border-dm-muted transition-colors cursor-zoom-in group"
            onClick={() => openAt(i)}
          >
            <img
              src={src}
              alt={`Facebook insights ${i + 1}`}
              className="w-full aspect-video object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
              loading="lazy"
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal/92 dark:bg-black/95 flex items-center justify-center p-4"
            onClick={close}
          >
            <button className="absolute top-4 right-4 text-pearl/70 hover:text-pearl transition-colors" onClick={close} aria-label="Close">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <button className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl/60 hover:text-pearl transition-colors p-2" onClick={prev} aria-label="Previous">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={photos[index]}
                alt={`Facebook insights ${index + 1}`}
                className="max-w-4xl max-h-[88vh] w-full object-contain shadow-2xl"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-pearl/60 hover:text-pearl transition-colors p-2" onClick={next} aria-label="Next">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-pearl/40 text-xs tracking-widest">
              {index + 1} / {photos.length} — click outside to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-pearl dark:bg-dm-bg transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <motion.div {...fadeUp(0)} className="mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal dark:text-dm-text mb-4">
            Experience
          </h2>
          <div className="w-16 h-0.5 bg-charcoal/20 dark:bg-dm-border" />
        </motion.div>

        {/* Top two cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {topCards.map((exp, index) => (
            <motion.div
              key={exp.title}
              {...fadeUp(0.08 + index * 0.1)}
              className="bg-white dark:bg-dm-card p-8 border border-warmgray dark:border-dm-border hover:border-charcoal/20 dark:hover:border-dm-muted transition-colors group"
            >
              <div className="w-11 h-11 border border-warmgray dark:border-dm-border flex items-center justify-center text-charcoal/55 dark:text-dm-muted mb-6 group-hover:border-charcoal/25 dark:group-hover:border-dm-muted group-hover:text-charcoal dark:group-hover:text-dm-text transition-colors">
                {exp.icon}
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal dark:text-dm-text mb-1">
                {exp.title}
              </h3>
              <p className="text-charcoal/45 dark:text-dm-muted text-xs uppercase tracking-widest mb-4">
                {exp.subtitle}
              </p>
              <p className="text-charcoal/60 dark:text-dm-muted text-sm leading-relaxed mb-6">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-pearl dark:bg-dm-bg text-charcoal/55 dark:text-dm-muted text-xs border border-warmgray dark:border-dm-border">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Media Architect — full-width feature card */}
        <motion.div
          {...fadeUp(0.28)}
          className="bg-white dark:bg-dm-card border border-warmgray dark:border-dm-border hover:border-charcoal/20 dark:hover:border-dm-muted transition-colors group"
        >
          <div className="p-8 lg:p-10">

            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div className="flex gap-5 items-start">
                <div className="w-11 h-11 shrink-0 border border-warmgray dark:border-dm-border flex items-center justify-center text-charcoal/55 dark:text-dm-muted group-hover:border-charcoal/25 dark:group-hover:border-dm-muted group-hover:text-charcoal dark:group-hover:text-dm-text transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal dark:text-dm-text mb-0.5">
                    Social Media Architect
                  </h3>
                  <p className="text-charcoal/45 dark:text-dm-muted text-xs uppercase tracking-widest">
                    &amp; Affiliate Marketer
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                {['Facebook Ads', 'Shopee Affiliate', 'Content Strategy', 'Meme Marketing'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-pearl dark:bg-dm-bg text-charcoal/55 dark:text-dm-muted text-xs border border-warmgray dark:border-dm-border">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-charcoal/60 dark:text-dm-muted text-sm leading-relaxed max-w-3xl mb-10">
              Architects viral content strategies across multiple Facebook pages, generating 195M+ views
              in 28 days through meme-based content and data-driven posting. Monetized via Facebook and
              Shopee Affiliate program.
            </p>

            {/* Stats */}
            <div className="mb-8">
              <p className="text-charcoal/35 dark:text-dm-muted text-[10px] uppercase tracking-widest mb-4">
                Results That Speak
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.08 }}
                    viewport={{ once: true }}
                    className="border border-warmgray dark:border-dm-border p-5 bg-pearl dark:bg-dm-bg"
                  >
                    <p className="font-serif text-3xl font-semibold text-charcoal dark:text-dm-text leading-none mb-1">
                      <Counter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-charcoal/70 dark:text-dm-text text-xs font-medium mb-0.5">{stat.label}</p>
                    <p className="text-charcoal/35 dark:text-dm-muted text-[10px] uppercase tracking-widest">{stat.sub}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* FB Insights */}
            <div>
              <p className="text-charcoal/35 dark:text-dm-muted text-[10px] uppercase tracking-widest mb-1">
                FB Insights Showcase
              </p>
              <p className="text-charcoal/40 dark:text-dm-muted text-xs mb-3">
                Live Facebook page performance data — click to enlarge
              </p>
              <FbLightbox photos={fbPhotos} />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Experience;
