import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, GitMerge, FileVideo, Users, ExternalLink, Zap, Terminal, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import PipelineModal from "@/components/PipelineModal";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const portfolioRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const scrollToPortfolio = () => {
    portfolioRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-foreground overflow-x-hidden font-sans">

      {/* Marquee Banner */}
      <div className="w-full bg-black text-white py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-6 text-xs font-mono tracking-widest uppercase px-8">
              <span>Join businesses already saving 10+ hours a week with automation</span>
              <span className="text-gray-500">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col items-center justify-center pt-20 pb-32 px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center z-10"
        >
          <motion.div variants={fadeInUp} className="mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black text-white text-xs font-medium tracking-widest font-mono uppercase">
            <Zap className="w-3 h-3" />
            <span>Available for new projects</span>
            <span className="ml-1 px-2 py-0.5 rounded-full bg-white text-black text-[10px] font-semibold tracking-wide normal-case">2 spots left this month</span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter mb-8 leading-[1.05] font-display text-black">
            Automation That Works <br/>
            While You Sleep
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            I build AI-powered workflows and n8n systems for businesses ready to scale.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-14 px-8 text-lg w-full sm:w-auto bg-black hover:bg-gray-800 text-white font-semibold rounded-none transition-all duration-200"
              onClick={scrollToPortfolio}
            >
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg w-full sm:w-auto bg-white hover:bg-gray-50 text-black border border-black rounded-none transition-all duration-200"
              asChild
            >
              <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">
                Hire Me on Fiverr
                <ExternalLink className="w-4 h-4 ml-2 opacity-60" />
              </a>
            </Button>
          </motion.div>

          {/* Social proof bar */}
          <motion.div variants={fadeInUp} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            {[
              { icon: "⚡", label: "Workflows delivered from 48hrs" },
              { icon: "🔒", label: "100% satisfaction guaranteed" },
              { icon: "🌍", label: "Clients across UK & Europe" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                <span className="text-base leading-none">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* What I Build */}
      <section className="py-32 px-6 relative border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-4 font-display tracking-tight text-black">What I Build</motion.h2>
              <motion.div variants={fadeInUp} className="h-1 w-20 bg-black"></motion.div>
            </div>
            <motion.p variants={fadeInUp} className="text-gray-500 max-w-md md:text-right">
              Architecting silent engines that drive revenue, save time, and eliminate human error.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Mail, title: "Email Automation", desc: "Smart email systems that respond, sort, and follow up — automatically." },
              { icon: GitMerge, title: "n8n Workflows", desc: "Custom no-code pipelines connecting your tools and triggering actions." },
              { icon: FileVideo, title: "Content Repurposing", desc: "Turn long-form content into shorts, clips, and posts on autopilot." },
              { icon: Users, title: "Lead Gen Pipelines", desc: "Scrape, enrich, and outreach to prospects without lifting a finger." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative p-10 bg-[#F5F5F5] border border-gray-200 hover:border-black transition-colors duration-300 overflow-hidden"
              >
                <service.icon className="w-10 h-10 text-black mb-8 relative z-10" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 relative z-10 font-display text-black">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed relative z-10 text-lg">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section ref={portfolioRef} className="py-32 px-6 relative bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-4 font-display tracking-tight text-black">Case Studies</motion.h2>
            <motion.div variants={fadeInUp} className="h-1 w-20 bg-black"></motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { title: "FLI Email Bot", desc: "AI email assistant with Telegram approval flow.", tag: "AI + n8n", icon: Terminal },
              { title: "YouTube → Shorts Pipeline", desc: "Automated short-form content engine via Submagic API.", tag: "Content Automation", icon: FileVideo },
              { title: "Lead Gen Workflow", desc: "Scrape, enrich and outreach pipeline built in n8n.", tag: "Lead Generation", icon: Code2 }
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group flex flex-col justify-between p-10 bg-[#F5F5F5] border border-gray-200 hover:border-black transition-all duration-300 h-full min-h-[360px] cursor-pointer"
              >
                <div>
                  <div className="flex justify-between items-start mb-10">
                    <div className="p-3 bg-white text-black border border-gray-200 group-hover:border-black transition-colors">
                      <project.icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-mono px-3 py-1.5 bg-white text-gray-600 border border-gray-200">{project.tag}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 font-display tracking-tight text-black">{project.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{project.desc}</p>
                </div>
                <button
                  onClick={() => setActiveProject(project.title)}
                  className="mt-8 flex items-center text-sm font-semibold text-gray-400 group-hover:text-black transition-colors uppercase tracking-wider"
                >
                  View Pipeline <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-32 px-6 bg-[#F5F5F5] border-y border-gray-200">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pl-6 border-l-4 border-black py-2"
          >
            <h2 className="text-xs md:text-sm font-bold mb-8 text-gray-400 font-mono tracking-widest uppercase">About</h2>
            <p className="text-2xl md:text-4xl leading-[1.4] text-gray-600 font-medium font-display">
              <span className="text-black">I'm an automation specialist focused on building reliable, scalable systems using n8n, AI integrations, and custom APIs.</span> Whether you need to automate your inbox, repurpose content at scale, or build a full lead gen engine — I design workflows that run 24/7 without babysitting. Based remotely, working with clients worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-40 px-6 text-center bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-10 font-display tracking-tight text-black">Ready to automate your business?</h2>
          <Button
            size="lg"
            className="h-16 px-12 text-xl bg-black hover:bg-gray-800 text-white font-bold rounded-none transition-all duration-200"
            asChild
          >
            <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">
              Hire Me on Fiverr
              <ArrowRight className="w-6 h-6 ml-3" />
            </a>
          </Button>
        </motion.div>
      </section>

      <footer className="py-8 px-6 text-center text-sm font-mono text-gray-400 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Automation Specialist.</p>
          <p className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-50"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
            </span>
            All systems operational
          </p>
        </div>
      </footer>

      <PipelineModal projectTitle={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
