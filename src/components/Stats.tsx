import { motion } from 'motion/react';
import { Users, GraduationCap, Award, Map } from 'lucide-react';

const stats = [
  { label: 'Students', value: '1000+', icon: <Users className="w-8 h-8" /> },
  { label: 'Experienced Teachers', value: '30+', icon: <GraduationCap className="w-8 h-8" /> },
  { label: 'Board Results (100%)', value: '100%', icon: <Award className="w-8 h-8" /> },
  { label: 'Acres Campus', value: '15+', icon: <Map className="w-8 h-8" /> },
];

export function Stats() {
  return (
    <section className="py-20 bg-[#050B18] text-white border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-[0.03] mix-blend-overlay grayscale"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-[#C5A059] mb-4 bg-white/5 border border-white/10 p-4 rounded-full">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-serif mb-2 text-white">
                {stat.value}
              </div>
              <div className="text-[10px] text-white/50 uppercase tracking-widest font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
