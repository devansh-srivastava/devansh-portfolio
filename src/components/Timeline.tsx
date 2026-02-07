import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  highlight: string;
  details: string[];
}

const experiences: Experience[] = [
  {
    id: 'deloitte',
    role: 'Associate Engineer II',
    company: 'Deloitte USI',
    period: '2025 — Present',
    highlight: 'Frontend development for multi-state insurance enrollment portal',
    details: [
      'Worked on frontend for an internal insurance enrolment portal across 17 U.S. states',
      'Implemented and maintained state-specific enrolment forms by translating physical PDF forms into structured, validated UI flows',
      'Contributed to a unified search and workflow improvements, simplifying agent navigation across complex enrolment scenarios',
      'Supported platform stability through Angular upgrades, security checks, documentation, and close coordination with QA, backend, and analysts'
    ]
  },
  {
    id: 'carelon',
    role: 'Associate Software Engineer',
    company: 'Carelon Global Solutions',
    period: '2023 — 2025',
    highlight: 'Built core workflow features for internal insurance enrollment platform',
    details: [
      'Built core workflow features for an internal insurance enrolment platform',
      'Built a Compare Feature for side-by-side enrolment validation, reducing manual review errors for agents',
      'Worked on configurable UI modules and state-specific logic during open enrolment under tight deadlines',
      'Improved code quality and reliability through vulnerability fixes, data sanitization, documentation, and cross-team coordination'
    ]
  },
  {
    id: 'littleleap',
    role: 'Full-Stack Intern',
    company: 'Little Leap',
    period: '2021',
    highlight: 'Contributed to internal tools and CRM platform development',
    details: [
      'Contributed to internal tools and a CRM platform',
      'Identified gaps in existing workflows and proposed feature-level improvements',
      'Built and enhanced features for an internal CRM platform, including certificate generation and Excel-based data upload',
      'Worked end-to-end on features, from idea discussion to implementation, in close collaboration with the team'
    ]
  }
];

const Timeline = () => {
  const [expanded, setExpanded] = useState<string | null>('deloitte');

  return (
    <section id="journey" className="px-6 md:px-12 lg:px-24 py-24 md:py-32">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sage text-sm tracking-[0.2em] uppercase font-medium mb-4">Experience</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold">The Journey</h2>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
                className="cursor-pointer group"
              >
                <div 
                  className="p-6 md:p-8 rounded-2xl border transition-all duration-300"
                  style={{ 
                    backgroundColor: expanded === exp.id ? 'var(--color-cream-dark)' : 'transparent',
                    borderColor: expanded === exp.id ? 'var(--color-sage)' : 'var(--color-muted)'
                  }}
                >
                  {/* Header row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-serif text-xl md:text-2xl group-hover:text-sage transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-muted">{exp.company}</p>
                    </div>
                    <p className="text-sm text-muted font-medium">{exp.period}</p>
                  </div>

                  {/* Highlight */}
                  <p className="text-charcoal-light">{exp.highlight}</p>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {expanded === exp.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-6 pt-6 space-y-3" style={{ borderTop: '1px solid var(--color-muted)' }}>
                          {exp.details.map((detail, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.1 }}
                              className="flex items-start gap-3 text-charcoal-light"
                            >
                              <span className="text-sage mt-1.5 text-xs">●</span>
                              <span>{detail}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
