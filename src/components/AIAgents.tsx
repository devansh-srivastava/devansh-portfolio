import { motion } from 'framer-motion';

interface AIAgent {
  id: string;
  name: string;
  purpose: string;
  description: string;
}

const agents: AIAgent[] = [
  {
    id: 'loan',
    name: 'Loan Agent',
    purpose: 'Telegram · n8n',
    description: 'Agentic workflow automating loan-related interactions and backend processes through Telegram.'
  }
];

const AIAgents = () => {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32" style={{ backgroundColor: 'var(--color-cream)' }}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sage text-sm tracking-[0.2em] uppercase font-medium mb-4">AI Work</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">Agent Fleet</h2>
          <p className="text-muted max-w-xl">
            Building products in the AI era means understanding AI deeply—not just using it, but architecting with it.
          </p>
        </motion.div>

        {/* Agents list - simple and clean */}
        <div className="space-y-4">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group"
            >
              <div 
                className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 py-6 border-b transition-colors duration-300"
                style={{ borderColor: 'var(--color-muted)' }}
              >
                {/* Number */}
                <span 
                  className="text-sm font-medium w-8"
                  style={{ color: 'var(--color-charcoal-light)' }}
                >
                  0{index + 1}
                </span>

                {/* Name */}
                <h3 className="font-serif text-xl md:text-2xl font-medium md:w-48 transition-colors duration-300 group-hover:text-sage">
                  {agent.name}
                </h3>

                {/* Purpose */}
                <span 
                  className="text-sm tracking-wider uppercase md:w-40"
                  style={{ color: 'var(--color-sage)' }}
                >
                  {agent.purpose}
                </span>

                {/* Description */}
                <p className="text-muted text-sm flex-1 md:text-right">
                  {agent.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 pt-16 border-t"
          style={{ borderColor: 'var(--color-muted)' }}
        >
          <blockquote className="font-serif text-2xl md:text-3xl italic text-center max-w-3xl mx-auto" style={{ color: 'var(--color-charcoal-light)' }}>
            "The best PM for an AI-powered product is one who builds AI themselves."
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default AIAgents;
