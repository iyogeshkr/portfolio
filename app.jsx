import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Rocket, 
  Users, 
  Award, 
  ChevronRight,
  ExternalLink,
  Terminal,
  Cpu,
  BrainCircuit,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Shared Components ---

const SectionHeading = ({ children, subtitle }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-zinc-400 max-w-2xl text-lg"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors ${className}`}>
    {children}
  </div>
);

const Badge = ({ children }) => (
  <span className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium border border-zinc-700">
    {children}
  </span>
);

// --- Main App Component ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { label: "Seed Funding", value: "₹4,00,000", sub: "Startup Bihar", icon: Rocket },
    { label: "Teams Mentored", value: "20+", sub: "4 teams funded", icon: Users },
    { label: "Student Impact", value: "3000+", sub: "10+ Colleges", icon: Globe },
    { label: "DPIIT Recognized", value: "Founder", sub: "Startcorn IT", icon: Award },
  ];

  const experiences = [
    {
      company: "Startup Cell, Bihar Govt.",
      role: "Startup Mentor",
      period: "2023 - Present",
      description: "Mentoring high-potential startups under the Dept. of Industries. Successfully guided 4 teams to secure funding and incubation.",
      highlights: ["Mentored 20+ teams", "Strategic roadmap design", "Investor readiness"]
    },
    {
      company: "Startcorn IT Solutions LLP",
      role: "Co-Founder & Designated Partner",
      period: "2022 - Present",
      description: "Building AI-driven infrastructure and digital solutions. Secured ₹4L funding and incubation at IIM Bodh Gaya.",
      highlights: ["DPIIT Recognized", "IIM Bodh Gaya Incubated", "Product Strategy"]
    },
    {
      company: "Startup Cell",
      role: "Former Program Coordinator",
      period: "2022 - 2023",
      description: "Led ecosystem development across Bihar, organizing 30+ events and impacting thousands of students.",
      highlights: ["30+ Events Organized", "3000+ Students impacted", "Cross-college networking"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-zinc-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter">YOGESH JHA</div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#impact" className="hover:text-white transition-colors">Impact</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a 
            href="#contact" 
            className="px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-zinc-200 transition-colors"
          >
            Work with me
          </a>
        </div>
      </nav>

      <main className="container mx-auto px-6 pt-32 md:pt-48 pb-20">
        
        {/* Hero Section */}
        <section className="mb-32">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Available for Elite AI & Founder Roles
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
            >
              I build <span className="text-zinc-500">AI products</span> that solve real-world problems.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-zinc-400 mb-10 leading-relaxed max-w-2xl"
            >
              Startup-focused AI Builder, Founder of a DPIIT recognized venture, and Mentor to the next generation of founders. Incubated at IIM Bodh Gaya.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a href="#work" className="px-8 py-4 rounded-full bg-white text-black font-bold flex items-center gap-2 group">
                View Work <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <div className="flex items-center gap-4 px-2">
                <a href="#" className="p-3 rounded-full hover:bg-zinc-900 transition-colors"><Linkedin size={24} /></a>
                <a href="#" className="p-3 rounded-full hover:bg-zinc-900 transition-colors"><Github size={24} /></a>
                <a href="#" className="p-3 rounded-full hover:bg-zinc-900 transition-colors"><Mail size={24} /></a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Impact Stats Grid (Bento Style) */}
        <section id="impact" className="mb-32">
          <SectionHeading subtitle="Hard numbers from 3+ years of building and mentoring.">Impact & Recognition</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-8 h-full flex flex-col justify-between group">
                  <div className="mb-8">
                    <stat.icon size={28} className="text-zinc-500 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-4xl font-bold mb-1">{stat.value}</h3>
                    <p className="font-medium text-white">{stat.label}</p>
                    <p className="text-sm text-zinc-500">{stat.sub}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Flagship Project */}
        <section id="work" className="mb-32">
          <SectionHeading subtitle="Focusing on AI-first solutions for high-impact sectors.">Featured Venture</SectionHeading>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-0 border-zinc-800">
              <div className="grid md:grid-cols-2 items-stretch">
                <div className="p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-zinc-800">
                  <Badge>Flagship AI Project</Badge>
                  <h3 className="text-4xl font-bold mt-6 mb-4">AI Artisan</h3>
                  <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                    A scalable AI-first platform designed to empower artisans by democratizing access to modern design, product intelligence, and digital commerce.
                  </p>
                  
                  <div className="space-y-6 mb-8">
                    <div className="flex gap-4 items-start">
                      <div className="p-2 rounded-lg bg-zinc-800 mt-1"><BrainCircuit size={20} /></div>
                      <div>
                        <h4 className="font-bold">LLM-Driven Design</h4>
                        <p className="text-sm text-zinc-500">Generates market-aligned product designs instantly.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="p-2 rounded-lg bg-zinc-800 mt-1"><Cpu size={20} /></div>
                      <div>
                        <h4 className="font-bold">Income Optimization</h4>
                        <p className="text-sm text-zinc-500">Algorithmically predicts trends to boost artisan stability.</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="px-6 py-3 rounded-xl bg-white text-black font-bold flex items-center gap-2">
                      Case Study <ChevronRight size={18} />
                    </button>
                    <button className="px-6 py-3 rounded-xl bg-zinc-800 text-white font-bold hover:bg-zinc-700 transition-colors">
                      Live Preview
                    </button>
                  </div>
                </div>
                <div className="bg-zinc-950 p-12 flex items-center justify-center min-h-[400px]">
                   {/* Abstract Visual Representation of AI Artisan */}
                   <div className="relative w-full aspect-square max-w-[300px]">
                      <div className="absolute inset-0 border-2 border-dashed border-zinc-800 rounded-full animate-spin-slow"></div>
                      <div className="absolute inset-4 border border-zinc-700 rounded-full"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                         <BrainCircuit size={80} className="text-white opacity-20" />
                      </div>
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black p-3 rounded-xl font-bold text-xs">
                        LLM POWERED
                      </div>
                   </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section className="mb-32">
          <SectionHeading subtitle="Leadership roles in startup ecosystems and engineering.">Experience</SectionHeading>
          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-8 group hover:bg-zinc-900/80">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold group-hover:text-white transition-colors">{exp.role}</h3>
                      <p className="text-zinc-500 font-medium">{exp.company}</p>
                    </div>
                    <div className="text-zinc-500 font-mono text-sm uppercase tracking-wider bg-zinc-800 px-3 py-1 rounded-md">
                      {exp.period}
                    </div>
                  </div>
                  <p className="text-zinc-400 mb-6 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((h, i) => (
                      <span key={i} className="text-xs font-bold uppercase tracking-widest text-zinc-600 flex items-center gap-1.5 border border-zinc-800 px-3 py-1.5 rounded-lg">
                        <Terminal size={12} /> {h}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Community & Leadership */}
        <section className="mb-32">
          <SectionHeading subtitle="Driving the local tech and startup narrative.">Leadership & Awards</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-8">
              <div className="flex gap-6 items-start">
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800"><Users size={32} /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">GDG Lead</h3>
                  <p className="text-zinc-400 mb-4">Leading Google Developer Groups and organizing sessions for 3000+ students across various campuses.</p>
                  <Badge>Community Leadership</Badge>
                </div>
              </div>
            </Card>
            <Card className="p-8">
              <div className="flex gap-6 items-start">
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800"><Award size={32} /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Public Speaker</h3>
                  <p className="text-zinc-400 mb-4">Delivered 30+ startup and 10+ tech sessions as a keynote speaker and guest lecturer.</p>
                  <Badge>30+ Sessions</Badge>
                </div>
              </div>
            </Card>
            <Card className="p-8">
              <div className="flex gap-6 items-start">
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800"><Award size={32} /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">UMANG 2025 Winner</h3>
                  <p className="text-zinc-400 mb-4">Winner in District Debate, GD & Extempore. Runner-Up in State-Level Finance Competition (CIMPHONY 2024).</p>
                  <Badge>State-Level Achievement</Badge>
                </div>
              </div>
            </Card>
            <Card className="p-8">
              <div className="flex gap-6 items-start">
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800"><Linkedin size={32} /></div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Ecosystem Voice</h3>
                  <p className="text-zinc-400 mb-4">Actively building a personal brand with 3800+ followers on LinkedIn focusing on AI and the startup ecosystem.</p>
                  <Badge>3.8k+ Followers</Badge>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="mb-20">
          <Card className="p-12 md:p-20 text-center relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
              <div className="grid grid-cols-12 gap-1 w-full h-full">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="border border-white aspect-square"></div>
                ))}
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Let’s build something impactful.</h2>
              <p className="text-xl text-zinc-400 mb-10 max-w-xl mx-auto">
                Currently open to startup collaborations, incubation opportunities, and technical consulting.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:your-email@example.com" 
                  className="px-10 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform"
                >
                  Send a Message
                </a>
                <a 
                  href="#" 
                  className="px-10 py-4 rounded-full bg-zinc-800 text-white font-bold text-lg hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2"
                >
                  LinkedIn <ExternalLink size={20} />
                </a>
              </div>
            </motion.div>
          </Card>
        </section>

      </main>

      <footer className="border-t border-zinc-900 py-12 bg-black">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-zinc-500 text-sm">
            © 2025 Yogesh Kumar Jha. Built for high-impact growth.
          </div>
          <div className="flex gap-8 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Github</a>
            <a href="#" className="hover:text-white transition-colors">Resume</a>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        @font-face {
          font-family: 'Geist';
          src: url('https://fonts.googleapis.com/css2?family=Geist:wght@100;400;700;900&display=swap');
        }
        body {
          font-family: 'Geist', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          background-color: #000;
        }
      `}} />
    </div>
  );
}
