import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  viewport: { once: true },
});

const categories = [
  {
    label: 'Camera Gear',
    subtitle: 'OJT Equipment',
    items: [
      {
        name: 'Sony FX3',
        desc: 'Full-frame cinema camera — cinematic 4K video for events and weddings.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
          </svg>
        ),
      },
      {
        name: 'Sony A7 II',
        desc: 'Full-frame mirrorless for stills — portraits, events, and low-light photography.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        ),
      },
      {
        name: 'Nikon DSLR',
        desc: 'Reliable workhorse for event coverage, reliable in bright outdoor conditions.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
    ],
  },
  {
    label: 'Creative Software',
    subtitle: 'Post-Production Stack',
    items: [
      {
        name: 'Lightroom Classic',
        desc: 'Professional photo editing and batch culling for event galleries.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 6.343l-.707-.707m12.728 12.728l-.707-.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ),
      },
      {
        name: 'Adobe Photoshop',
        desc: 'Advanced retouching, compositing, and graphic design work.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        name: 'DaVinci Resolve',
        desc: 'Professional color grading and video editing for cinematic deliveries.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4" />
          </svg>
        ),
      },
      {
        name: 'CapCut',
        desc: 'Fast-turn social media edits — reels, highlights, and short-form content.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      },
    ],
  },
  {
    label: 'Dev Stack',
    subtitle: 'Web Development',
    items: [
      {
        name: 'Laravel 11',
        desc: 'Primary backend framework — clean MVC, Eloquent, artisan, and beyond.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        ),
      },
      {
        name: 'MySQL',
        desc: 'Relational database design — normalized schemas, relationships, migrations.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 12c0 2.21 3.582 4 8 4s8-1.79 8-4" />
          </svg>
        ),
      },
      {
        name: 'Bootstrap 5',
        desc: 'Rapid UI scaffolding for projects that need professional styling fast.',
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        ),
      },
    ],
  },
];

const GearTools = () => {
  return (
    <section id="gear" className="py-24 bg-pearl dark:bg-dm-bg transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <motion.div {...fadeUp(0)} className="mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal dark:text-dm-text mb-4">
            Gear &amp; Tools
          </h2>
          <div className="w-16 h-0.5 bg-charcoal/20 dark:bg-dm-border mb-4" />
          <p className="text-charcoal/50 dark:text-dm-muted max-w-xl">
            The equipment and software I use across photography, video, and web development.
          </p>
        </motion.div>

        <div className="space-y-14">
          {categories.map((cat, ci) => (
            <div key={cat.label}>
              {/* Category label */}
              <motion.div {...fadeUp(0.05)} className="flex items-baseline gap-4 mb-7">
                <h3 className="font-serif text-xl font-semibold text-charcoal dark:text-dm-text">
                  {cat.label}
                </h3>
                <span className="text-charcoal/35 dark:text-dm-muted text-xs uppercase tracking-widest">
                  {cat.subtitle}
                </span>
                <div className="flex-1 h-px bg-warmgray dark:bg-dm-border ml-2" />
              </motion.div>

              {/* Cards grid */}
              <div className={`grid gap-4 ${cat.items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                {cat.items.map((item, ii) => (
                  <motion.div
                    key={item.name}
                    {...fadeUp(0.05 + ci * 0.04 + ii * 0.06)}
                    className="bg-white dark:bg-dm-card p-6 border border-warmgray dark:border-dm-border hover:border-charcoal/20 dark:hover:border-dm-muted transition-colors group"
                  >
                    <div className="w-11 h-11 border border-warmgray dark:border-dm-border flex items-center justify-center text-charcoal/50 dark:text-dm-muted mb-4 group-hover:border-charcoal/25 dark:group-hover:border-dm-muted group-hover:text-charcoal dark:group-hover:text-dm-text transition-colors">
                      {item.icon}
                    </div>
                    <h4 className="font-serif text-base font-semibold text-charcoal dark:text-dm-text mb-2">
                      {item.name}
                    </h4>
                    <p className="text-charcoal/55 dark:text-dm-muted text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GearTools;
