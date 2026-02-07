import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32" style={{ backgroundColor: 'var(--color-cream)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sage text-sm tracking-[0.2em] uppercase font-medium mb-4">Let's Connect</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
            Ready to build products together?
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Technical credibility. Proven PM skills. AI-native thinking. 
            The rare combination for building exceptional products.
          </p>
        </motion.div>

        {/* Contact buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="mailto:Devansh.srivastava2@gmail.com"
            className="px-8 py-4 rounded-full font-medium text-white transition-all duration-300 hover:opacity-90"
            style={{ backgroundColor: 'var(--color-sage)' }}
          >
            Get in Touch
          </a>
          <a
            href="https://www.linkedin.com/in/devansh-sri/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full font-medium border transition-all duration-300 hover:bg-terracotta hover:border-terracotta hover:text-white"
            style={{ borderColor: 'var(--color-terracotta)', color: 'var(--color-terracotta)' }}
          >
            LinkedIn
          </a>
        </motion.div>

        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted mb-16"
        >
          <a href="mailto:Devansh.srivastava2@gmail.com" className="hover:text-sage transition-colors">
            Devansh.srivastava2@gmail.com
          </a>
          <span style={{ color: 'var(--color-muted)' }}>•</span>
          <a href="tel:+917838006151" className="hover:text-sage transition-colors">
            +91-7838006151
          </a>
          <span style={{ color: 'var(--color-muted)' }}>•</span>
          <a 
            href="https://github.com/devansh-srivastava" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-sage transition-colors"
          >
            GitHub
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center pt-8 border-t"
          style={{ borderColor: 'var(--color-muted)' }}
        >
          <p className="text-sm text-muted">
            New Delhi, India
          </p>
          <p className="text-xs mt-2" style={{ color: 'var(--color-charcoal-light)' }}>
            © 2025 Devansh Srivastava
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
