import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  viewport: { once: true },
});

const whatIDo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Development',
    desc: 'Full-stack Laravel + React apps with clean architecture and real-world purpose.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Event Photography',
    desc: 'Capturing weddings, events, and moments with a Nikon + Sony FX3 setup.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
      </svg>
    ),
    title: 'Video Editing',
    desc: 'Storytelling through DaVinci Resolve and CapCut — from weddings to reels.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Brand & Marketing',
    desc: 'Managing Wearhaus Thrifts on Facebook + Shopee affiliate using meme-driven creative.',
  },
];

const funFacts = [
  { label: 'Based in', value: 'Tuburan, Cebu 🇵🇭' },
  { label: 'Studied at', value: 'CTU – Tuburan Campus' },
  { label: 'Currently', value: 'OJT – Multimedia Specialist' },
  { label: 'Shoots with', value: 'Nikon & Sony FX3' },
  { label: 'Edits in', value: 'DaVinci Resolve' },
  { label: 'Codes with', value: 'Laravel & React' },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-dm-surface transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <motion.div {...fadeUp(0)} className="mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal dark:text-dm-text mb-4">
            About Me
          </h2>
          <div className="w-16 h-0.5 bg-charcoal/20 dark:bg-dm-border" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16">

          {/* ── Left: Bio ── */}
          <div className="lg:col-span-3 space-y-6">
            <motion.p {...fadeUp(0.05)} className="text-charcoal/70 dark:text-dm-muted text-lg leading-relaxed">
              I'm an IT graduate from{' '}
              <span className="text-charcoal dark:text-dm-text font-medium">
                Cebu Technological University – Tuburan Campus
              </span>
              , and I wear a lot of hats — by choice.
            </motion.p>

            <motion.p {...fadeUp(0.1)} className="text-charcoal/70 dark:text-dm-muted text-lg leading-relaxed">
              By day I'm a web developer who likes clean code and practical systems.
              By weekend I'm behind a camera at weddings and events. In between, I
              manage a thrift brand on Facebook and run a Shopee affiliate store using
              meme-led content that actually converts.
            </motion.p>

            <motion.p {...fadeUp(0.15)} className="text-charcoal/70 dark:text-dm-muted text-lg leading-relaxed">
              Currently doing my OJT as a{' '}
              <span className="text-charcoal dark:text-dm-text font-medium">Multimedia Specialist</span>,
              blending technical skills with creative production — and loving every bit
              of the overlap.
            </motion.p>

            {/* Fun facts strip */}
            <motion.div
              {...fadeUp(0.2)}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4"
            >
              {funFacts.map((fact) => (
                <div key={fact.label} className="border-l-2 border-warmgray dark:border-dm-border pl-3">
                  <p className="text-charcoal/40 dark:text-dm-muted text-xs uppercase tracking-widest mb-0.5">
                    {fact.label}
                  </p>
                  <p className="text-charcoal dark:text-dm-text text-sm font-medium">{fact.value}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: What I Do cards ── */}
          <div className="lg:col-span-2 space-y-4">
            <motion.p {...fadeUp(0.05)} className="text-charcoal/40 dark:text-dm-muted text-xs uppercase tracking-widest mb-6">
              What I Do
            </motion.p>
            {whatIDo.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(0.08 + i * 0.07)}
                className="flex gap-4 p-5 border border-warmgray dark:border-dm-border hover:border-charcoal/20 dark:hover:border-dm-muted transition-colors group"
              >
                <div className="w-9 h-9 shrink-0 border border-warmgray dark:border-dm-border flex items-center justify-center text-charcoal/50 dark:text-dm-muted group-hover:border-charcoal/25 dark:group-hover:border-dm-muted group-hover:text-charcoal dark:group-hover:text-dm-text transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-charcoal dark:text-dm-text mb-1">
                    {item.title}
                  </h4>
                  <p className="text-charcoal/55 dark:text-dm-muted text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
