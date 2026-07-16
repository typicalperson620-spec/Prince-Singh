import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const news = [
  {
    date: "15 Oct",
    title: "Annual Sports Meet 2026",
    desc: "Join us for three days of athletic excellence and sportsmanship."
  },
  {
    date: "28 Oct",
    title: "Science Exhibition",
    desc: "Students presenting innovative projects and working models."
  },
  {
    date: "05 Nov",
    title: "Parent-Teacher Meeting",
    desc: "First term academic review and performance discussion."
  }
];

export function NewsEvents() {
  return (
    <section className="py-24 bg-[#050B18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-4">Stay Updated</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white">
              Latest <span className="italic text-white/50">News & Events</span>
            </h3>
          </div>
          <a href="#" className="mt-6 md:mt-0 inline-flex items-center text-[#C5A059] text-[10px] font-bold uppercase tracking-widest hover:text-white group">
            View All Updates
            <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="bg-[#0A192F] border border-white/5 p-8 rounded-2xl transition-all duration-500 group-hover:bg-[#0A192F]/80 group-hover:border-[#C5A059]/30">
                <div className="flex items-center text-[#C5A059] text-xs font-bold uppercase tracking-widest mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  {item.date}
                </div>
                <h4 className="text-xl font-serif text-white mb-3 group-hover:text-[#C5A059] transition-colors">{item.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{item.desc}</p>
                <div className="inline-flex items-center text-[10px] font-bold text-white uppercase tracking-widest group-hover:text-[#C5A059] transition-colors">
                  Read More
                  <ArrowRight className="ml-2 w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
