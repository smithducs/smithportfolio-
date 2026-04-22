import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  viewport: { once: true },
});

const skillCategories = [
  {
    title: 'Web Development',
    skills: ['Laravel', 'PHP', 'MySQL', 'React', 'Bootstrap', 'JavaScript', 'Vite'],
  },
  {
    title: 'Creative Suite',
    skills: ['Lightroom Classic', 'Photoshop', 'CapCut', 'DaVinci Resolve'],
  },
  {
    title: 'Marketing',
    skills: ['Facebook Ads', 'Shopee Affiliate', 'Content Creation', 'Social Media Strategy'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-dm-surface transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <motion.div {...fadeUp(0)} className="mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal dark:text-dm-text mb-4">
            Skills
          </h2>
          <div className="w-16 h-0.5 bg-charcoal/20 dark:bg-dm-border" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              {...fadeUp(0.06 + ci * 0.1)}
            >
              <h3 className="font-serif text-xl font-semibold text-charcoal dark:text-dm-text mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.06 + ci * 0.08 + si * 0.04,
                    }}
                    viewport={{ once: true }}
                    className="px-4 py-2 bg-pearl dark:bg-dm-card text-charcoal/65 dark:text-dm-muted text-sm border border-warmgray dark:border-dm-border hover:border-charcoal/25 dark:hover:border-dm-muted hover:text-charcoal dark:hover:text-dm-text transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
