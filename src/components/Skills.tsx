   import { motion } from 'framer-motion';

interface Skill {
  name: string;
  category: 'technical' | 'productWorkflow' | 'processDelivery';
}

const skills: { [key: string]: Skill[] } = {
  technical: [
    { name: 'Angular', category: 'technical' },
    { name: 'TypeScript', category: 'technical' },
    { name: 'JavaScript', category: 'technical' },
    { name: 'React Native', category: 'technical' },
    { name: 'Firebase', category: 'technical' },
    { name: 'SQL', category: 'technical' },
    { name: 'REST APIs', category: 'technical' },
    { name: 'AWS (foundational knowledge)', category: 'technical' },
  ],
  productWorkflow: [
    { name: 'Requirements Analysis', category: 'productWorkflow' },
    { name: 'Feature Scoping & Prioritization', category: 'productWorkflow' },
    { name: 'UX & Workflow Optimization', category: 'productWorkflow' },
    { name: 'Cross-functional Collaboration', category: 'productWorkflow' },
    { name: 'Stakeholder Communication', category: 'productWorkflow' },
  ],
  processDelivery: [
    { name: 'Agile / Scrum', category: 'processDelivery' },
    { name: 'JIRA & Documentation', category: 'processDelivery' },
    { name: 'Release Coordination', category: 'processDelivery' },
    { name: 'Quality & Stability Focus', category: 'processDelivery' },
  ],
};

const stats = [
  { value: '40+', label: 'UI forms implemented' },
  { value: '17', label: 'U.S. states supported' },
  { value: '2', label: 'agentic AI systems built' },
];

const Skills = () => {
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
          <p className="text-sage text-sm tracking-[0.2em] uppercase font-medium mb-4">Capabilities</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">Skills & Impact</h2>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div 
                className="font-serif text-4xl md:text-5xl font-semibold mb-2"
                style={{ color: 'var(--color-sage)' }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Skills by category */}
        <div className="grid md:grid-cols-3 gap-12">
          {/* Technical */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-serif text-xl font-medium mb-6 pb-4 border-b" style={{ borderColor: 'var(--color-muted)' }}>
              Technical
            </h3>
            <ul className="space-y-3">
              {skills.technical.map((skill, idx) => (
                <li key={idx} className="text-muted text-sm">{skill.name}</li>
              ))}
            </ul>
          </motion.div>

          {/* Product & Workflow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-serif text-xl font-medium mb-6 pb-4 border-b" style={{ borderColor: 'var(--color-muted)' }}>
              Product & Workflow
            </h3>
            <ul className="space-y-3">
              {skills.productWorkflow.map((skill, idx) => (
                <li key={idx} className="text-muted text-sm">{skill.name}</li>
              ))}
            </ul>
          </motion.div>

          {/* Process & Delivery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-serif text-xl font-medium mb-6 pb-4 border-b" style={{ borderColor: 'var(--color-muted)' }}>
              Process & Delivery
            </h3>
            <ul className="space-y-3">
              {skills.processDelivery.map((skill, idx) => (
                <li key={idx} className="text-muted text-sm">{skill.name}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
