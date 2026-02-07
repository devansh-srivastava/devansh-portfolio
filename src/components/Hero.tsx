import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-5xl mx-auto">
        {/* Main content - asymmetric layout */}
        <div className="grid md:grid-cols-12 gap-12 md:gap-8 items-center">
          
          {/* Left: Text content - takes more space */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 space-y-8"
          >
            {/* Small label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sage text-sm tracking-[0.2em] uppercase font-medium"
            >
              Product-Minded Engineer
            </motion.p>

            {/* Main headline */}
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] tracking-tight">
              Devansh
              <br />
              <span className="text-muted">Srivastava</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-lg">
              Product-minded frontend engineer.
              Building multi-state internal platforms and exploring agentic AI workflows.
            </p>

            {/* Stats - minimal */}
            <div className="flex gap-12 pt-4">
              <div>
                <p className="font-serif text-3xl text-charcoal">40+</p>
                <p className="text-sm text-muted mt-1">UI Forms Implemented</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-charcoal">17</p>
                <p className="text-sm text-muted mt-1">U.S. States Supported</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-sage">2</p>
                <p className="text-sm text-muted mt-1">Agentic Workflows Built</p>
              </div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-4"
            >
              <a
                href="#journey"
                className="inline-flex items-center gap-2 text-sage hover:text-terracotta transition-colors duration-300 group"
              >
                <span className="text-sm tracking-wide">Explore my journey</span>
                <svg 
                  className="w-4 h-4 transform group-hover:translate-y-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Photo - smaller, offset */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <div className="relative">
              {/* Decorative shape behind */}
              <div 
                className="absolute -top-4 -right-4 w-full h-full rounded-2xl"
                style={{ backgroundColor: 'var(--color-muted)' }}
              />
              
              {/* Photo */}
              <div className="relative overflow-hidden rounded-2xl" style={{ backgroundColor: 'var(--color-cream-dark)' }}>
                <img 
                  src="https://static.wixstatic.com/media/5efcc6_396b6152d8fd4c8aa3b0bdf0b495c1ce~mv2.png/v1/crop/x_646,y_189,w_634,h_697/fill/w_400,h_440,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/pic_2.png" 
                  alt="Devansh Srivastava"
                  className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 px-5 py-3 rounded-xl shadow-lg"
                style={{ backgroundColor: 'var(--color-cream)' }}
              >
                <p className="text-xs text-muted uppercase tracking-wider">Based in</p>
                <p className="font-serif text-lg">New Delhi</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;