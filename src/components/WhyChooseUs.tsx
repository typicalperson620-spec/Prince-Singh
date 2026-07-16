import { motion } from 'motion/react';
import { BookOpen, Home, MonitorPlay, FlaskConical, Library, Trophy, Users, ShieldCheck } from 'lucide-react';

const features = [
  {
    title: 'Experienced Faculty',
    description: 'Learn from highly qualified and dedicated educators committed to student success.',
    icon: <Users className="w-8 h-8" />
  },
  {
    title: 'Smart Classrooms',
    description: 'Interactive digital learning environments for better understanding.',
    icon: <MonitorPlay className="w-8 h-8" />
  },
  {
    title: 'Modern Labs',
    description: 'Fully equipped Science and Computer labs for practical knowledge.',
    icon: <FlaskConical className="w-8 h-8" />
  },
  {
    title: 'Hostel Facilities',
    description: 'Safe, secure, and comfortable residential setup with nutritious meals.',
    icon: <Home className="w-8 h-8" />
  },
  {
    title: 'Rich Library',
    description: 'Vast collection of books, journals, and digital resources to foster reading habits.',
    icon: <Library className="w-8 h-8" />
  },
  {
    title: 'Sports & Athletics',
    description: 'Extensive sports facilities encouraging physical fitness and teamwork.',
    icon: <Trophy className="w-8 h-8" />
  },
  {
    title: 'Holistic Curriculum',
    description: 'Balanced academic structure integrated with co-curricular activities.',
    icon: <BookOpen className="w-8 h-8" />
  },
  {
    title: 'Safe Environment',
    description: '24/7 security and surveillance ensuring the utmost safety of students.',
    icon: <ShieldCheck className="w-8 h-8" />
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#050B18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4">School Infrastructure</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Building the Foundation for <span className="italic text-[#C5A059]">Brilliant Futures</span>
          </h3>
          <p className="text-white/60 text-sm">
            We provide a comprehensive ecosystem designed to bring out the best in every child.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-1">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 p-8 rounded-2xl border border-white/5 flex flex-col justify-between hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="text-[#C5A059] mb-6">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-2">{feature.title}</h4>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
