"use client";

import { motion, Variants } from "framer-motion";
import { Terminal, Calendar, Award, GraduationCap } from "lucide-react";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

const stats = [
  { value: "2+", label: "Years Front-End Focus" },
  { value: "8", label: "Production Projects" },
];

const technologies = ["Next.js", "TypeScript", "Tailwind CSS", "React", "Node.js", "MongoDB"];

const timelineData = [
  {
    icon: <GraduationCap size={14} className="text-brand-teal" />,
    period: "2020 - 2024",
    title: "BSCS Graduate",
    location: "University of Okara"
  },
  {
    icon: <Award size={14} className="text-brand-teal" />,
    period: "2024",
    title: "MERN Stack Certification",
    location: "Knowledge Streams"
  },
  {
    icon: <Calendar size={14} className="text-brand-teal" />,
    period: "2025 - 2026",
    title: "Front-End Specialist",
    location: "8+ Live Deployments"
  }
];

export default function AboutMe() {
  return (
    <section 
      id="about" 
      // Responsive height padding: centers on laptop, snaps to exact grid lines on 2xl+
      className="min-h-screen py-16 lg:py-20 2xl:pt-[96px] 2xl:pb-[96px] flex flex-col justify-center 2xl:justify-start border-t border-gray-800/30 relative z-10"
    >
      {/* Grid container scales up its items-start layout dynamically */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 2xl:gap-16 items-start w-full">
        
        {/* Left Column: Responsive spaced content */}
        <div className="lg:col-span-6 space-y-8 lg:space-y-10 2xl:space-y-16 flex flex-col justify-between h-full">
          
          {/* Top Component: System Path Tag */}
          <div className="flex items-center gap-3 font-mono text-[10px] text-gray-500 tracking-widest uppercase select-none border-b border-gray-800/40 pb-4">
            <Terminal size={12} className="text-brand-teal animate-pulse" />
            <span>SYS_PATH // PORTFOLIO // PROFILE_DIAGNOSTIC</span>
            <span className="ml-auto text-gray-600">LOC_ID: 01</span>
          </div>

          {/* Core Biography Texts */}
          <div className="space-y-5 lg:space-y-6">
            <div className="space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-brand-teal font-mono font-bold">
                01 . Biography
              </h2>
              <p className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                Who is <span className="text-brand-teal">Sheraz Asad</span>?
              </p>
            </div>
            
            <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
              I am a dedicated Front-End Engineer and Full Stack Developer holding a <strong className="text-brand-teal font-semibold">BSCS (Bachelor of Science in Computer Science) from the University of Okara</strong>, and certified as a completed <strong className="text-brand-teal font-semibold">MERN Stack Trainee from Knowledge Streams</strong>. Over the past 2 years, I have focused on engineering fast, highly interactive, and optimized web architectures.
            </p>

            <p className="text-gray-400 text-sm leading-relaxed">
              My development ecosystem is centered strictly around modern production-ready web software. I utilize <strong className="text-white font-medium">TypeScript</strong> to write highly predictable, type-safe application logic, <strong className="text-white font-medium">Next.js</strong> for handling rapid server-side optimization and clean routing mechanisms, and <strong className="text-white font-medium">Tailwind CSS</strong> to construct custom fluid layout interfaces that transition beautifully across any screen size.
            </p>
          </div>

          {/* Bottom Component: Tech Chronology Grid */}
          <div className="space-y-3 pt-2">
            <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest select-none">
              // Professional Timeline Path
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 2xl:gap-4">
              {timelineData.map((item, index) => (
                <div 
                  key={index} 
                  className="p-3.5 lg:p-4 rounded-xl bg-gray-950/20 border border-gray-900/80 flex flex-col justify-between hover:border-gray-800 transition-colors shadow-sm"
                >
                  <div className="flex justify-between items-center mb-3 lg:mb-4">
                    <span className="text-[10px] font-mono text-gray-500 font-bold">{item.period}</span>
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white tracking-tight leading-tight">{item.title}</h5>
                    <p className="text-[11px] text-gray-500 font-mono mt-1 leading-none">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Cards scale gaps dynamically (`gap-4` on laptop, `2xl:gap-8` on large screens) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 2xl:gap-8">
          
          {/* Metrics Row */}
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -5, borderColor: "var(--color-brand-teal)" }}
              className="p-5 lg:p-6 bg-gray-900/20 border border-gray-800/60 rounded-2xl transition-colors duration-300 backdrop-blur-sm"
            >
              <h3 className="text-3xl lg:text-4xl font-black text-white tracking-tight mb-1">
                {stat.value}
              </h3>
              <p className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}

          {/* Interactive Mock IDE Window */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="bg-gray-950/70 border border-gray-800/80 rounded-2xl p-4 lg:p-5 font-mono text-[11px] md:text-xs text-gray-400 space-y-1 relative overflow-hidden shadow-2xl sm:col-span-2 backdrop-blur-md hover:border-gray-700 transition-colors"
          >
            <div className="flex gap-1.5 pb-3 border-b border-gray-900 mb-3 select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
              <span className="text-[10px] text-gray-600 ml-2">developer.json</span>
            </div>
            
            <div><span className="text-brand-teal">"education"</span>: &#123;</div>
            <div className="pl-4"><span className="text-purple-400">"degree"</span>: <span className="text-emerald-400">"BS in Computer Science"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"university"</span>: <span className="text-emerald-400">"University of Okara"</span></div>
            <div>&#125;,</div>
            <div><span className="text-brand-teal">"training"</span>: &#123;</div>
            <div className="pl-4"><span className="text-purple-400">"certification"</span>: <span className="text-emerald-400">"MERN Stack Graduate"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"incubator"</span>: <span className="text-emerald-400">"Knowledge Streams"</span></div>
            <div>&#125;</div>
          </motion.div>

          {/* Architecture Pill Stack */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="p-5 lg:p-6 bg-gray-900/20 border border-gray-800/60 rounded-2xl sm:col-span-2 space-y-3.5 backdrop-blur-sm"
          >
            <h4 className="text-xs font-mono text-brand-teal uppercase tracking-wider font-bold">
              Preferred Architecture Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span 
                  key={index}
                  className="text-xs font-mono bg-gray-950/60 text-gray-300 border border-gray-800/60 px-3 py-1.5 rounded-xl shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Fowler Quote Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="p-5 lg:p-6 bg-gradient-to-br from-brand-teal/5 to-emerald-500/0 border border-brand-teal/10 rounded-2xl flex flex-col justify-between group sm:col-span-2 backdrop-blur-sm"
          >
            <p className="text-sm text-gray-300 italic font-medium leading-relaxed">
              "Any fool can write code that a computer can understand. Good programmers write code that humans can understand."
            </p>
            <span className="text-xs font-mono text-brand-teal mt-4 block">
              → Martin Fowler
            </span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}