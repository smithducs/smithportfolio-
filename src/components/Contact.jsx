import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  viewport: { once: true },
});

// ─── Replace these with your real EmailJS credentials ──────────────────────
// Sign up free at https://emailjs.com → Email Services → Email Templates
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
// ───────────────────────────────────────────────────────────────────────────

const contactLinks = [
  {
    name: 'Email',
    value: 'smitalferez@gmail.com',
    href: 'mailto:smitalferez@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: 'Phone',
    value: '09929983564',
    href: 'tel:09929983564',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    value: 'github.com/smithducs',
    href: 'https://github.com/smithducs',
    external: true,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    value: 'facebook.com/mistakeshit',
    href: 'https://www.facebook.com/mistakeshit',
    external: true,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

const inputClass =
  'w-full px-4 py-3 bg-pearl dark:bg-dm-card border border-warmgray dark:border-dm-border text-charcoal dark:text-dm-text text-sm placeholder:text-charcoal/30 dark:placeholder:text-dm-muted/50 focus:outline-none focus:border-charcoal/40 dark:focus:border-dm-muted transition-colors font-sans';

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('success');
      formRef.current.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(err?.text || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-dm-surface transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <motion.div {...fadeUp(0)} className="mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal dark:text-dm-text mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-0.5 bg-charcoal/20 dark:bg-dm-border mb-4" />
          <p className="text-charcoal/50 dark:text-dm-muted max-w-md">
            Have a project in mind or want to collaborate? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-14">

          {/* ── Left: contact info ── */}
          <div className="lg:col-span-2 space-y-3">
            {contactLinks.map((c, i) => (
              <motion.a
                key={c.name}
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                {...fadeUp(0.06 + i * 0.07)}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-5 bg-pearl dark:bg-dm-card border border-warmgray dark:border-dm-border hover:border-charcoal/20 dark:hover:border-dm-muted transition-colors group"
              >
                <div className="w-11 h-11 shrink-0 border border-warmgray dark:border-dm-border flex items-center justify-center text-charcoal/45 dark:text-dm-muted group-hover:border-charcoal/25 dark:group-hover:border-dm-muted group-hover:text-charcoal dark:group-hover:text-dm-text transition-colors">
                  {c.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-charcoal/35 dark:text-dm-muted text-[10px] uppercase tracking-widest mb-0.5">
                    {c.name}
                  </p>
                  <p className="text-charcoal dark:text-dm-text font-medium text-sm truncate">{c.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* ── Right: EmailJS form ── */}
          <motion.div {...fadeUp(0.1)} className="lg:col-span-3">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-64 flex flex-col items-center justify-center border border-warmgray dark:border-dm-border p-12 text-center"
              >
                <div className="w-12 h-12 border border-charcoal/20 dark:border-dm-border flex items-center justify-center mb-5 text-charcoal dark:text-dm-text">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-xl text-charcoal dark:text-dm-text mb-2">Message Sent</h3>
                <p className="text-charcoal/55 dark:text-dm-muted text-sm mb-6">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-charcoal/50 dark:text-dm-muted text-xs underline underline-offset-4 hover:text-charcoal dark:hover:text-dm-text transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-charcoal/45 dark:text-dm-muted text-xs uppercase tracking-widest mb-2">
                      Your Name
                    </label>
                    <input
                      name="user_name"
                      type="text"
                      required
                      placeholder="John Doe"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal/45 dark:text-dm-muted text-xs uppercase tracking-widest mb-2">
                      Email Address
                    </label>
                    <input
                      name="user_email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-charcoal/45 dark:text-dm-muted text-xs uppercase tracking-widest mb-2">
                    Subject
                  </label>
                  <input
                    name="subject"
                    type="text"
                    required
                    placeholder="Project inquiry, collab, etc."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-charcoal/45 dark:text-dm-muted text-xs uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project or idea..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-sm"
                  >
                    {errorMsg}
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-charcoal dark:bg-dm-text text-pearl dark:text-dm-bg font-sans font-medium text-sm tracking-wide
                    hover:bg-charcoal/85 dark:hover:bg-dm-text/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed
                    flex items-center justify-center gap-3"
                  whileHover={status !== 'loading' ? { y: -1 } : {}}
                  whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                >
                  {status === 'loading' ? (
                    <>
                      {/* Spinner */}
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12" cy="12" r="10"
                          stroke="currentColor" strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>

                <p className="text-charcoal/30 dark:text-dm-muted/50 text-xs text-center pt-1">
                  Powered by EmailJS — messages land directly in my inbox.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
