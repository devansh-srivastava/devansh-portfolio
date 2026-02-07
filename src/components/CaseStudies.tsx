import { useState } from 'react';
import { motion } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 'merifile',
    title: 'MeriFile',
    type: 'AI Assistant',
    description: 'WhatsApp-based file assistant that organizes, stores, and retrieves documents through natural conversation. Features voice transcription, automatic summaries, and seamless file management.',
    tags: ['Twilio', 'Google Cloud', 'OpenAI']
  },
  {
    id: 'tapsy',
    title: 'Tapsy',
    type: 'Mobile App',
    description: 'Social drinking game app syncing with show audio. Full product ownership from ideation to MVP launch using React Native and Firebase.',
    tags: ['React Native', 'Firebase', 'Product Ownership']
  },
  {
    id: 'food',
    title: 'Food Delivery Analysis',
    type: 'Product Teardown',
    description: 'Retention strategy analysis proposing loyalty-gamification system to increase repeat orders through streaks and achievements.',
    tags: ['User Retention', 'Gamification', 'Strategy']
  },
  {
    id: 'dating',
    title: 'Dating App Concept',
    type: 'Product Teardown',
    description: 'Designed intent-based onboarding to solve user-intent mismatch, improving match quality through upfront relationship goal segmentation.',
    tags: ['User Research', 'Onboarding', 'UX Design']
  }
];

const CaseStudies = () => {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32" style={{ backgroundColor: 'var(--color-cream-dark)' }}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sage text-sm tracking-[0.2em] uppercase font-medium mb-4">Projects</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">Product Thinking</h2>
          <p className="text-muted max-w-xl">
            From full app ownership to strategic analysis—demonstrating how I approach product challenges.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group cursor-pointer"
            >
              <div 
                className="h-full p-8 rounded-2xl border transition-all duration-500"
                style={{ 
                  backgroundColor: hoveredProject === project.id ? 'var(--color-cream)' : 'transparent',
                  borderColor: hoveredProject === project.id ? 'var(--color-sage)' : 'var(--color-muted)'
                }}
              >
                {/* Type label */}
                <p 
                  className="text-xs tracking-wider uppercase mb-4 transition-colors duration-300"
                  style={{ color: hoveredProject === project.id ? 'var(--color-sage)' : 'var(--color-charcoal-light)' }}
                >
                  {project.type}
                </p>

                {/* Title */}
                <h3 className="font-serif text-2xl md:text-3xl mb-4 transition-colors duration-300 group-hover:text-sage">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full transition-colors duration-300"
                      style={{ 
                        backgroundColor: 'var(--color-muted)',
                        color: 'var(--color-charcoal-light)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
