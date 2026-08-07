import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Terminal, Shield, Cpu, Download,
  Github, Linkedin, Mail, ChevronRight,
  ExternalLink, Activity, Database, User, Crosshair,
  Award, Send, BookOpen
} from 'lucide-react';

import { SKILLS } from './data/skills';
import { PROJECTS } from './data/projects';
import { CERTIFICATIONS } from './data/certifications';
import { BLOGS } from './data/blogs';

import { useTypingEffect } from './hooks/useTypingEffect';

import { Background } from './components/Background';
import { LoadingScreen } from './components/LoadingScreen';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { CyberCore } from './components/CyberCore';
import { NameAnimationBackground } from './components/NameAnimationBackground';
import { LokiName } from './components/LokiName';
import { ManifestoPopup } from './components/ManifestoPopup';
import { BlogReader } from './components/BlogReader';
import { ThreeDBackground } from './components/ThreeDBackground';
import { useCyberDrone } from './hooks/useCyberDrone';

// --- MAIN APP COMPONENT ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [showBlogPrompt, setShowBlogPrompt] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  
  // Internal Router State
  const [currentView, setCurrentView] = useState('home');
  const [activeBlog, setActiveBlog] = useState(null);

  const { displayedText: typedGreeting } = useTypingEffect("Hello, friend. Are you a 1 or a 0?", 70, 500);
  const [time, setTime] = useState("");

  useCyberDrone(!loading && audioEnabled);

  const { scrollYProgress, scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const [location, setLocation] = useState("LOADING...");
  // Scroll Progress Listener for Blog Prompt
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest > 0.95) {
        setShowBlogPrompt(true);
      } else if (latest < 0.90) {
        setShowBlogPrompt(false);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        setLocation(`${data.city.toUpperCase()}_${data.country_code}`);
      })
      .catch(() => setLocation("UNKNOWN"));
  }, []);


  useEffect(() => {
    setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString('en-US', { hour12: false })), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBlogClick = (blog) => {
    if (blog.isMedium) {
      window.open(blog.url || 'https://medium.com', '_blank');
    } else {
      setActiveBlog(blog);
      setCurrentView('blog');
      window.scrollTo(0, 0);
    }
  };

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#121414] text-[#e2e2e2] font-sans selection:bg-[#D2FF00] selection:text-black">
      {/* Global Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#D2FF00] z-[60] origin-left shadow-[0_0_15px_rgba(210,255,0,0.8)]"
        style={{ scaleX: scrollYProgress }}
      />
      
      {/* Global Viewport HUD Frame */}
      <div className="fixed inset-0 z-50 pointer-events-none border-[8px] border-[#121414]/50 mix-blend-overlay hidden md:block" />

      <div className="fixed top-24 left-4 z-50 pointer-events-none text-[#D2FF00] font-mono text-[10px] opacity-50 flex-col gap-1 hidden xl:flex">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D2FF00] animate-pulse" />
          REC_ACTIVE
        </span>

        <span>{time} // {location}</span>
      </div>

      {/* Draggable Operator Widget */}
      <motion.div 
        drag 
        dragMomentum={false}
        className="fixed z-50 top-40 right-8 w-56 bg-[#1a1c1c]/90 backdrop-blur-md border border-[#2D2D2D] p-4 shadow-[0_0_30px_rgba(0,0,0,0.6)] cursor-move group hidden lg:block"
      >
        <div className="flex justify-between items-center mb-4 border-b border-[#2D2D2D] pb-2">
          <span className="font-mono text-[10px] text-[#D2FF00] uppercase tracking-widest">DAEMON_WATCHER</span>
          <Activity className="w-3 h-3 text-[#D2FF00] animate-pulse" />
        </div>
        <div className="space-y-3 font-mono text-[10px] text-[#c6c6c6]">
          <div className="flex justify-between">
            <span className="text-[#888]">Target:</span>
            <span>E_Corp_Root</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#888]">Paranoia Lvl:</span>
            <span className="text-[#D2FF00] animate-pulse">MAXIMUM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#888]">Mode:</span>
            <span>Invisible</span>
          </div>
        </div>
      </motion.div>

      <ThreeDBackground />
      <Background />
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-[#121414]/90 backdrop-blur-xl border-b border-[#2D2D2D]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 font-mono text-[#D2FF00] font-bold text-xl tracking-tighter uppercase cursor-pointer"
            onClick={() => { window.open('https://youtu.be/XMEXPkPmmq0?si=kpGYU_YFM0pzqRCs', '_blank'); setCurrentView('home'); window.scrollTo(0,0); }}
          >
            <Shield className="w-6 h-6" />
            <span>ROOT@<span className="text-white">DEVSECOPS</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-[12px] font-bold uppercase tracking-widest text-[#c6c6c6]">
            {['Home', 'About', 'Skills', 'Projects', 'Blogs', 'Contact'].map(item => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => { 
                  if(currentView !== 'home') { 
                    setCurrentView('home'); 
                    setTimeout(() => document.getElementById(item.toLowerCase())?.scrollIntoView(), 100); 
                  } 
                }}
                className="hover:text-[#D2FF00] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setAudioEnabled(!audioEnabled)} 
              className={`hidden sm:flex items-center gap-2 px-3 py-1 text-[10px] uppercase font-bold tracking-widest border transition-all cursor-pointer ${audioEnabled ? 'border-[#D2FF00] text-[#D2FF00]' : 'border-[#2D2D2D] text-[#555] hover:border-[#888] hover:text-[#888]'}`}
            >
              <Activity className={`w-3 h-3 ${audioEnabled ? 'animate-pulse' : ''}`} />
              <span>SND: {audioEnabled ? 'ON' : 'OFF'}</span>
            </button>
            <button 
              onClick={() => setTerminalOpen(true)}
              className="flex items-center gap-2 px-6 py-3 text-[12px] uppercase font-bold tracking-widest bg-transparent border border-[#2D2D2D] text-[#e2e2e2] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-all cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              <span>Terminal</span>
            </button>
          </div>
        </div>
      </nav>

      {currentView === 'home' ? (
        <main className="pt-24 pb-24">
          {/* HERO SECTION */}
          <motion.section 
            id="home" 
            style={{ y: heroY, opacity: heroOpacity }}
            className="min-h-[85vh] flex flex-col md:flex-row items-center justify-center max-w-7xl mx-auto px-6 gap-12 relative"
          >
            {/* Background Watermark Typography */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-[-1] pointer-events-none opacity-[0.03] flex flex-col hidden md:flex">
              <span className="text-[12vw] font-black uppercase text-transparent stroke-text leading-[0.8] tracking-tighter">CONTROL</span>
              <span className="text-[10vw] font-black uppercase text-transparent stroke-text leading-[0.8] tracking-tighter ml-32">IS AN ILLUSION</span>
            </div>

            <div className="flex-1 space-y-8 z-10 relative p-8">
              <NameAnimationBackground />

              {/* HUD Brackets */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#D2FF00] opacity-50" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#D2FF00] opacity-50" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#D2FF00] opacity-50" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#D2FF00] opacity-50" />

              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-3 h-4"
              >
                <span className="w-2 h-2 bg-[#D2FF00] rounded-none animate-pulse shadow-[0_0_10px_rgba(210,255,0,0.8)]" />
                <span className="font-mono text-[#D2FF00] tracking-widest text-[12px] uppercase">
                  FSOCIETY_ACTIVE
                </span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
                className="text-6xl md:text-8xl font-black tracking-tighter text-white uppercase leading-[0.9]"
              >
                ADITYA<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D2FF00] to-white">
                  PATRO
                </span>
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}
                className="h-8 text-lg md:text-xl text-[#c6c6c6] font-mono uppercase tracking-tight border-l-2 border-[#2D2D2D] pl-4 flex items-center"
              >
                {typedGreeting}
                <span className="animate-pulse inline-block ml-1 bg-[#D2FF00] w-3 h-5 translate-y-[2px]" />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <a 
                  href="/AdityaPatro_Resume9.pdf" 
                  download="Aditya_Patro_Resume.pdf"
                  className="px-8 py-4 bg-[#D2FF00] text-black font-bold uppercase tracking-widest text-[12px] hover:bg-white transition-colors flex items-center gap-3 shadow-[0_0_20px_rgba(210,255,0,0.3)] hover:shadow-[0_0_35px_rgba(210,255,0,0.6)] cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Download Resume
                </a>
                <a 
                  href="#blogs"
                  className="px-8 py-4 bg-transparent border border-[#2D2D2D] text-white font-bold uppercase tracking-widest text-[12px] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors flex items-center gap-3 cursor-pointer"
                >
                  View Logs <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
            
            <div className="flex-1 flex justify-center items-center">
              <CyberCore />
            </div>
          </motion.section>

          {/* ABOUT ME SECTION */}
          <section id="about" className="py-32 max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="mb-16 flex items-center gap-4"
            >
              <User className="w-8 h-8 text-[#D2FF00]" />
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Operator Profile</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#2D2D2D] to-transparent ml-4" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              {/* Identity Card */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                className="md:col-span-4 relative group"
              >
                <div className="absolute inset-0 bg-[#D2FF00]/10 translate-x-4 translate-y-4 border border-[#D2FF00]/30 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
                <div className="relative bg-[#1a1c1c] border border-[#2D2D2D] p-8 aspect-[4/5] flex flex-col justify-between hover:border-[#D2FF00] transition-colors">
                  <div className="flex justify-between items-start mb-8">
                    <span className="font-mono text-[10px] text-[#D2FF00] bg-[#D2FF00]/10 px-2 py-1 uppercase tracking-widest border border-[#D2FF00]/20">ID: 9482-SYS</span>
                    <Crosshair className="text-[#555] w-6 h-6 animate-[spin_10s_linear_infinite]" />
                  </div>
                  
                  <div className="text-center flex-1 flex flex-col justify-center items-center relative">
                    {/* Anime Avatar Container */}
                    <div className="w-full max-w-[180px] aspect-[3/4] bg-zinc-900 mb-6 overflow-hidden relative group/photo shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-[#00FF41]/30 cursor-pointer">
                      <img
                        src="/profile.png"
                        alt="Hunter Adi"
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-300 group-hover/photo:scale-110 group-hover/photo:grayscale"
                      />
                      
                      {/* Brightening overlay to make the multiply stamp pop */}
                      <div className="absolute inset-0 bg-white/40 opacity-0 group-hover/photo:opacity-100 transition-opacity duration-300 z-0 pointer-events-none" />

                      {/* Red Paper Wrap / Eye Slash with WANTED text (Appears on Hover) */}
                      <div className="absolute top-[35%] -left-[10%] w-[120%] h-10 bg-[#ff0033] -rotate-[10deg] opacity-0 group-hover/photo:opacity-90 transition-all duration-300 scale-x-0 group-hover/photo:scale-x-100 origin-left z-10 flex flex-col justify-center items-center shadow-[0_0_15px_rgba(255,0,51,0.8)] pointer-events-none">
                        <span className="font-black text-black text-sm tracking-[0.3em] uppercase drop-shadow-[0_1px_1px_rgba(255,255,255,0.3)]">
                          Let's Build Together
                        </span>
                      </div>
                      
                      {/* Scanline Overlay */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.1)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none mix-blend-overlay z-30" />
                    </div>

                    <LokiName />
                    <div className="font-mono text-[#D2FF00] uppercase text-[10px] tracking-widest mt-2"></div>
                  </div>

                  <div className="mt-8">
                    <div className="flex justify-between font-mono text-[10px] text-[#888] uppercase mb-2">
                      <span>Operational Capacity</span>
                      <span className="text-[#D2FF00]">100%</span>
                    </div>
                    <div className="w-full h-1 bg-[#121414] border border-[#2D2D2D]">
                      <div className="h-full bg-[#D2FF00] shadow-[0_0_5px_#D2FF00]" style={{ width: '100%' }} />
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="md:col-span-8 space-y-8">
                <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-4 flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D2FF00]" />
                    Background Intel
                  </h3>
                  <div className="space-y-4 text-[#c6c6c6] text-[14px] leading-relaxed border-l-2 border-[#2D2D2D] pl-6 font-mono">
                    <p>
                      &gt; Highly specialized DevSecOps Engineer with over 6 years of experience in architecting zero-trust networks, automating security audits, and hardening cloud infrastructure. 
                    </p>
                    <p>
                      &gt; My methodology bridges the gap between aggressive development velocity and uncompromised system security, ensuring seamless CI/CD pipelines without exposing vulnerable threat vectors.
                    </p>
                    <p>
                      &gt; When off-duty, I am actively engaging in Capture-The-Flag (CTF) operations, contributing to open-source security intelligence, and researching quantum-resistant cryptography frameworks.
                    </p>
                    
                    <motion.div 
                      whileHover={{ scale: 1.02, rotate: -1 }}
                      className="mt-10 p-5 bg-[#D2FF00]/5 border border-[#D2FF00]/30 text-[#e2e2e2] relative overflow-hidden"
                    >
                      <div className="absolute -top-4 -right-4 text-[#D2FF00] opacity-10 scale-150 rotate-12"><Terminal className="w-24 h-24"/></div>
                      <p className="italic text-[#D2FF00] mb-2 text-[10px] uppercase tracking-widest">// Operator's Inner Monologue</p>
                      <p className="text-[13px] relative z-10 font-mono">I've never been great at talking to people. I prefer code. It doesn't lie, it doesn't wear a mask. When I look at a system, I don't see the interface, I see the flaws. Security is an illusion, a lie they tell you to make you feel safe. We are all vulnerable. But I can patch yours.</p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* SKILLS SECTION */}
          <section id="skills" className="py-32 max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="mb-16 flex items-center gap-4"
            >
              <Cpu className="w-8 h-8 text-[#D2FF00]" />
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Tactical Arsenal</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#2D2D2D] to-transparent ml-4" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
              {Object.entries(SKILLS).map(([category, skills], idx) => (
                <motion.div 
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`bg-[#1a1c1c] border border-[#2D2D2D] p-8 hover:border-[#D2FF00] transition-colors group relative overflow-hidden ${idx === 1 ? 'lg:translate-y-12' : ''} ${idx === 2 ? 'lg:-translate-y-6' : ''} ${idx === 4 ? 'lg:translate-y-8' : ''}`}
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D2FF00] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="text-[14px] font-bold text-[#c6c6c6] mb-6 uppercase tracking-widest flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#D2FF00] group-hover:shadow-[0_0_10px_#D2FF00] transition-shadow" />
                    {category.replace('_', '/')}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {skills.map(skill => (
                      <div key={skill.name} className="relative group/skill cursor-default">
                        <div className="flex items-center justify-between px-3 py-2 bg-[#121414] border border-[#2D2D2D] group-hover/skill:border-[#D2FF00]/50 transition-colors relative z-10 overflow-hidden">
                          <div className="flex items-center gap-2 relative z-10">
                            <div className="w-1.5 h-1.5 bg-[#555] group-hover/skill:bg-[#D2FF00] group-hover/skill:shadow-[0_0_5px_#D2FF00] transition-all" />
                            <span className="text-[#e2e2e2] text-[12px] font-mono uppercase">{skill.name}</span>
                          </div>
                          <span className="text-[#D2FF00] text-[10px] font-mono tracking-widest opacity-0 group-hover/skill:opacity-100 transition-opacity relative z-10">
                            {skill.level}%
                          </span>
                          {/* Scanning background percentage bar */}
                          <div 
                            className="absolute top-0 left-0 h-full bg-[#D2FF00]/10 w-0 group-hover/skill:w-full transition-all duration-500 ease-out z-0 border-r border-[#D2FF00]"
                            style={{ maxWidth: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* PROJECTS SECTION */}
          <section id="projects" className="py-32 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="mb-16 flex items-center gap-4 max-w-7xl mx-auto px-6"
            >
              <Database className="w-8 h-8 text-[#D2FF00]" />
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Active Directives</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#2D2D2D] to-transparent ml-4" />
            </motion.div>

            <div className="relative w-full overflow-hidden pause-on-hover">
              <div className="absolute inset-y-0 left-0 w-8 md:w-32 bg-gradient-to-r from-[#121414] to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-8 md:w-32 bg-gradient-to-l from-[#121414] to-transparent z-10 pointer-events-none" />
              
              <div className="flex w-max gap-8 animate-marquee px-4">
                {[...PROJECTS, ...PROJECTS, ...PROJECTS, ...PROJECTS].map((project, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="w-[300px] md:w-[400px] shrink-0 group relative bg-[#1a1c1c] border border-[#2D2D2D] overflow-hidden hover:shadow-[0_0_30px_rgba(210,255,0,0.15)] hover:border-[#D2FF00] transition-all"
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#D2FF00]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-[10px] bg-[#D2FF00]/10 text-[#D2FF00] px-2 py-1 border border-[#D2FF00]/20 uppercase">Clearance: Level 5</span>
                          <span className="font-mono text-[8px] text-[#888] uppercase tracking-widest flex items-center gap-1">
                            <span className="w-1 h-1 bg-[#D2FF00] rounded-full animate-pulse" /> Mission Secure
                          </span>
                        </div>
                        <div className="text-[#c6c6c6] group-hover:text-[#D2FF00] transition-colors">
                          {project.icon}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-tight">{project.title}</h3>
                      <p className="text-[#c6c6c6] text-[14px] leading-relaxed mb-8 h-24">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech.map(t => (
                          <span key={t} className="text-[10px] font-mono text-[#e2e2e2] bg-[#121414] border border-[#2D2D2D] px-2 py-1 uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4 border-t border-[#2D2D2D] pt-6">
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] font-bold text-[#c6c6c6] hover:text-[#D2FF00] transition-colors uppercase tracking-widest relative z-20 cursor-pointer">
                            <Github className="w-4 h-4" /> Source
                          </a>
                        )}
                        {project.live && (
                          <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] font-bold text-[#c6c6c6] hover:text-[#D2FF00] transition-colors uppercase tracking-widest relative z-20 cursor-pointer">
                            <ExternalLink className="w-4 h-4" /> Live
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CERTIFICATIONS SECTION */}
          <section id="certifications" className="py-32 max-w-7xl mx-auto px-6">
             <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="mb-16 flex items-center gap-4"
            >
              <Award className="w-8 h-8 text-[#D2FF00]" />
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Security Credentials</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#2D2D2D] to-transparent ml-4" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#1a1c1c] border border-[#2D2D2D] p-8 hover:border-[#D2FF00] transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Award className="w-24 h-24 text-[#D2FF00]" />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <span className="font-mono text-[#D2FF00] text-[10px] bg-[#D2FF00]/10 px-2 py-1 border border-[#D2FF00]/20 uppercase tracking-widest">
                        Verified
                      </span>
                      {cert.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2 pr-8">{cert.title}</h3>
                    <div className="text-[#c6c6c6] text-[14px] font-bold mb-6 uppercase tracking-widest">{cert.issuer}</div>
                    
                    <div className="flex justify-between items-end border-t border-[#2D2D2D] pt-6 font-mono text-[10px] text-[#888] uppercase">
                      <div>
                        <div className="mb-1">Issued</div>
                        <div className="text-[#c6c6c6]">{cert.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="mb-1">Credential ID</div>
                        <div className="text-[#D2FF00]">{cert.id}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* BLOGS SECTION */}
          <section id="blogs" className="py-32 max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="mb-16 flex items-center gap-4"
            >
              <BookOpen className="w-8 h-8 text-[#D2FF00]" />
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">PERSONAL BLOG </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#2D2D2D] to-transparent ml-4" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BLOGS.map((blog, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative bg-[#1a1c1c] border border-[#2D2D2D] overflow-hidden hover:shadow-[0_0_30px_rgba(210,255,0,0.15)] hover:border-[#D2FF00] transition-all flex flex-col"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#D2FF00]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="p-8 flex-1 flex flex-col relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <span className="font-mono text-[10px] bg-[#D2FF00]/10 text-[#D2FF00] px-2 py-1 border border-[#D2FF00]/20 uppercase">
                        {blog.date}
                      </span>
                      <span className="font-mono text-[10px] text-[#888] tracking-widest uppercase">
                        {blog.readTime}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight group-hover:text-[#D2FF00] transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    
                    <p className="text-[#c6c6c6] text-[14px] leading-relaxed mb-8 flex-1 line-clamp-3">
                      {blog.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {blog.tags.map(t => (
                        <span key={t} className="text-[10px] font-mono text-[#e2e2e2] bg-[#121414] border border-[#2D2D2D] px-2 py-1 uppercase">
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4 border-t border-[#2D2D2D] pt-6">
                      <button 
                        onClick={() => handleBlogClick(blog)} 
                        className="flex items-center gap-2 text-[12px] font-bold text-[#c6c6c6] hover:text-[#D2FF00] transition-colors uppercase tracking-widest relative z-20 cursor-pointer"
                      >
                        Read Log <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact" className="py-32 max-w-7xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="mb-16 flex items-center gap-4"
            >
              <Send className="w-8 h-8 text-[#D2FF00]" />
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Contact Link</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#2D2D2D] to-transparent ml-4" />
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="bg-[#1a1c1c] border border-[#2D2D2D] p-8 flex flex-col md:flex-row gap-12 justify-between items-center"
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-4">Secure Communications</h3>
                  <p className="text-[#c6c6c6] text-[14px] leading-relaxed font-mono border-l-2 border-[#D2FF00] pl-4">
                    &gt; My inbox is open for new opportunities, collaborations, or discussions regarding cloud security and DevSecOps architecture. Initiate a secure transmission using the direct channels provided.
                  </p>
                </div>
                
                <div className="flex-1 w-full space-y-4">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=adityapatro2510@gmail.com&su=Portfolio%20Inquiry&body=Hi%20Aditya,"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 border border-[#2D2D2D] bg-[#121414] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors group"
                  >
                    <Mail className="w-5 h-5 text-[#c6c6c6] group-hover:text-[#D2FF00]" />
                    <div className="font-mono text-[12px] tracking-widest">
                      adityapatro2510@gmail.com
                    </div>
                  </a>
                  <a href="https://github.com/Adityaa2510" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 border border-[#2D2D2D] bg-[#121414] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors group cursor-pointer">
                    <Github className="w-5 h-5 text-[#c6c6c6] group-hover:text-[#D2FF00]" />
                    <div className="font-mono text-[12px] tracking-widest uppercase">github.com/adityapatro</div>
                  </a>
                  <a href="https://www.linkedin.com/in/aditya-patro-abp27707506/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 border border-[#2D2D2D] bg-[#121414] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors group cursor-pointer">
                    <Linkedin className="w-5 h-5 text-[#c6c6c6] group-hover:text-[#D2FF00]" />
                    <div className="font-mono text-[12px] tracking-widest uppercase">linkedin.com/in/adityapatro</div>
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
      ) : (
        <BlogReader blog={activeBlog} onBack={() => { setCurrentView('home'); window.scrollTo(0, 0); }} />
      )}

      {/* FOOTER */}
      <footer className="border-t border-[#2D2D2D] bg-[#1a1a1a] py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-mono text-[#D2FF00] font-bold uppercase tracking-tighter">
            <Shield className="w-5 h-5" />
            <span>ROOT@<span className="text-white">DEVSECOPS</span></span>
          </div>
          <div className="text-[12px] text-[#c6c6c6] font-mono uppercase tracking-widest">
            System uptime: <span className="text-[#D2FF00]">99.99%</span>
          </div>
          <div className="flex gap-4">
            {[Github, Linkedin, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 border border-[#2D2D2D] bg-[#121414] flex items-center justify-center text-[#c6c6c6] hover:text-black hover:bg-[#D2FF00] hover:border-[#D2FF00] transition-all cursor-pointer">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* FLOATING TERMINAL */}
      <InteractiveTerminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />

      {/* BLOG MANIFESTO POPUP */}
      <ManifestoPopup isVisible={showBlogPrompt} onClose={() => setShowBlogPrompt(false)} />

      {/* GLOBAL STYLES */}
      <style dangerouslySetInnerHTML={{__html: `
        /* Aggressive Retro Pixel Cursors for ALL elements */
        * {
          cursor: url('https://unpkg.com/pixel-cursors@1.1.2/cursors/default.png'), auto;
        }
        a, a *, button, button *, [role="button"], [role="button"] *, .cursor-pointer, .cursor-pointer *, .contact-node, .contact-node * {
          cursor: url('https://unpkg.com/pixel-cursors@1.1.2/cursors/pointer.png'), pointer !important;
        }
        input, textarea {
          cursor: url('https://unpkg.com/pixel-cursors@1.1.2/cursors/text.png'), text !important;
        }

        .preserve-3d { transform-style: preserve-3d; }
        .perspective-[1000px] { perspective: 1000px; }
        .perspective-[800px] { perspective: 800px; }
        .stroke-text {
          -webkit-text-stroke: 2px #D2FF00;
        }

        @keyframes pixel-bob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        .animate-pixel-bob { animation: pixel-bob 0.4s steps(2, end) infinite; }
        @keyframes pixel-swing-front { 0%, 100% { transform: rotate(-35deg); } 50% { transform: rotate(35deg); } }
        .animate-pixel-swing-front { animation: pixel-swing-front 0.4s steps(2, end) infinite; }
        @keyframes pixel-swing-back { 0%, 100% { transform: rotate(35deg); } 50% { transform: rotate(-35deg); } }
        .animate-pixel-swing-back { animation: pixel-swing-back 0.4s steps(2, end) infinite; }

        @keyframes scan {
          0%, 100% { top: 0; opacity: 0; }
          50% { top: 100%; opacity: 1; }
        }

        @keyframes cyber-glitch {
          0% { clip-path: inset(10% 0 80% 0); transform: translate(-2px, 1px); }
          20% { clip-path: inset(80% 0 5% 0); transform: translate(2px, -1px); }
          40% { clip-path: inset(40% 0 40% 0); transform: translate(-2px, 2px); }
          60% { clip-path: inset(90% 0 2% 0); transform: translate(2px, -2px); }
          80% { clip-path: inset(15% 0 70% 0); transform: translate(-1px, 1px); }
          100% { clip-path: inset(50% 0 30% 0); transform: translate(1px, -1px); }
        }

        .velocity-grid {
          background-image: 
            linear-gradient(to right, rgba(45, 45, 45, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(45, 45, 45, 0.3) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: grid-scroll 3s linear infinite;
        }
        
        @keyframes grid-scroll {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }

        .scanline {
          background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.2));
          background-size: 100% 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.2);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2D2D2D;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #D2FF00;
        }

        html { scroll-behavior: auto; }

        .pause-on-hover:hover .animate-marquee {
          animation-play-state: paused;
        }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }

        /* Tiptap / ProseMirror Internal Blog Styles */
        .tiptap.ProseMirror h2 { font-size: 1.8rem; font-weight: 900; text-transform: uppercase; color: #fff; margin-top: 2.5rem; margin-bottom: 1rem; letter-spacing: -0.05em; }
        .tiptap.ProseMirror p { font-size: 1rem; line-height: 1.8; color: #c6c6c6; margin-bottom: 1.5rem; font-family: monospace; }
        .tiptap.ProseMirror blockquote { border-left: 2px solid #D2FF00; padding-left: 1.5rem; font-style: italic; color: #888; margin: 2rem 0; background: rgba(210,255,0,0.05); padding: 1.5rem; }
        .tiptap.ProseMirror pre { background: #1a1c1c; border: 1px solid #2D2D2D; padding: 1.5rem; overflow-x: auto; margin-bottom: 1.5rem; box-shadow: inset 0 0 10px rgba(0,0,0,0.5); }
        .tiptap.ProseMirror code { color: #00FF41; font-family: monospace; font-size: 0.85rem; }
        .tiptap.ProseMirror em { color: #D2FF00; font-style: italic; }
        .tiptap.ProseMirror *:focus { outline: none; }
      `}} />
    </div>
  );
}