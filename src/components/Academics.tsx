import { motion } from 'motion/react';
import { BookA, Atom, Calculator, Beaker } from 'lucide-react';

const programs = [
  {
    level: "Pre-Primary",
    grades: "Nursery - UKG",
    description: "Play-way method focusing on motor skills, social interaction, and basic cognitive development in a joyful environment.",
    icon: <BookA className="w-8 h-8 text-[#C5A059]" />
  },
  {
    level: "Primary",
    grades: "Classes I - V",
    description: "Foundational learning in languages, mathematics, environmental science, and creative arts.",
    icon: <Calculator className="w-8 h-8 text-[#C5A059]" />
  },
  {
    level: "Middle",
    grades: "Classes VI - VIII",
    description: "Transitioning to complex concepts with specialized teachers for science, social studies, and advanced mathematics.",
    icon: <Beaker className="w-8 h-8 text-[#C5A059]" />
  },
  {
    level: "Secondary & Senior Secondary",
    grades: "Classes IX - XII",
    description: "Rigorous academic preparation for board exams. Streams offered in Class XI-XII: Science, Commerce, and Humanities.",
    icon: <Atom className="w-8 h-8 text-[#C5A059]" />
  }
];

export function Academics() {
  return (
    <section id="academics" className="py-24 bg-[#050B18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4">Academic Programs</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Curriculum Designed for <span className="italic text-[#C5A059]">Success</span>
          </h3>
          <p className="text-white/60 text-sm">
            Our comprehensive academic structure spans from early childhood education to senior secondary level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col sm:flex-row gap-6 p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#0A192F] border border-white/10 flex items-center justify-center flex-shrink-0">
                {program.icon}
              </div>
              <div>
                <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-2">{program.level}</h4>
                <span className="inline-block px-3 py-1 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
                  {program.grades}
                </span>
                <p className="text-white/50 text-sm leading-relaxed">
                  {program.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
