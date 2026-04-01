import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, GitMerge, FileVideo, Users, ExternalLink, Zap, Terminal, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import PipelineModal from "@/components/PipelineModal";
import ParticleCanvas from "@/components/ParticleCanvas";
import ContactForm from "@/components/ContactForm";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const TICKER_MESSAGES = [
  "⚡ Workflows delivered in 48hrs",
  "🤖 AI-powered automation",
  "📈 Save 10+ hours a week",
  "🔒 100% satisfaction guaranteed",
  "🚀 Trusted by businesses across UK & Europe",
  "⏰ Only 2 client spots left this month",
];

export default function Home() {
  const portfolioRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const scrollToPortfolio = () => {
    portfolioRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-foreground overflow-x-hidden font-sans">

      {/* Ticker Banner */}
      <div className="w-full bg-black text-white py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...TICKER_MESSAGES, ...TICKER_MESSAGES].map((msg, i) => (
            <span key={i} className="inline-flex items-center text-xs font-mono tracking-widest uppercase px-8">
              <span>{msg}</span>
              <span className="ml-8 text-gray-600">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative min-h-[88vh] flex flex-col items-center justify-center py-16 px-5 overflow-hidden">
        <ParticleCanvas />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <motion.div variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black text-white text-xs font-medium tracking-widest font-mono uppercase">
            <Zap className="w-3 h-3 flex-shrink-0" />
            <span>Available for new projects</span>
            <span className="ml-1 px-2 py-0.5 rounded-full bg-white text-black text-[10px] font-semibold tracking-wide normal-case">2 spots left this month</span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 leading-[1.08] font-display text-black">
            Automation That Works While You Sleep
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            I build AI-powered workflows and n8n systems for businesses ready to scale.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-13 px-8 text-base w-full sm:w-auto bg-black hover:bg-gray-800 text-white font-semibold rounded-none transition-all duration-200"
              onClick={scrollToPortfolio}
            >
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-13 px-8 text-base w-full sm:w-auto bg-white hover:bg-gray-50 text-black border border-black rounded-none transition-all duration-200"
              asChild
            >
              <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">
                Hire Me on Fiverr
                <ExternalLink className="w-4 h-4 ml-2 opacity-60" />
              </a>
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            {[
              { icon: "⚡", label: "Workflows delivered in 48hrs" },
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
      <section className="py-16 px-5 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-3 font-display tracking-tight text-black">What I Build</motion.h2>
              <motion.div variants={fadeInUp} className="h-1 w-16 bg-black"></motion.div>
            </div>
            <motion.p variants={fadeInUp} className="text-gray-500 max-w-md md:text-right text-sm">
              Architecting silent engines that drive revenue, save time, and eliminate human error.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Mail,      title: "Email Automation",     desc: "Smart email systems that respond, sort, and follow up — automatically." },
              { icon: GitMerge,  title: "n8n Workflows",        desc: "Custom no-code pipelines connecting your tools and triggering actions." },
              { icon: FileVideo, title: "Content Repurposing",  desc: "Turn long-form content into shorts, clips, and posts on autopilot." },
              { icon: Users,     title: "Lead Gen Pipelines",   desc: "Scrape, enrich, and outreach to prospects without lifting a finger." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="group p-7 bg-black border border-black transition-colors duration-300"
              >
                <service.icon className="w-8 h-8 mb-5 text-white" strokeWidth={1.5} />
                <h3 className="text-lg font-bold mb-2 font-display text-white">{service.title}</h3>
                <p className="leading-relaxed text-sm text-gray-400">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-black py-12 px-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4"
        >
          {[
            { value: "10+",  label: "Projects Delivered" },
            { value: "48hr", label: "Average Turnaround" },
            { value: "100%", label: "Client Satisfaction" },
            { value: "2+",   label: "Years Building Automations" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`flex flex-col items-center justify-center py-8 px-6 text-center ${i % 2 === 0 ? "border-r border-white/20" : ""} ${i !== 3 ? "lg:border-r border-white/20" : ""}`}
            >
              <span className="text-4xl md:text-5xl font-bold text-white font-display tracking-tight">{stat.value}</span>
              <span className="mt-2 text-xs text-gray-400 font-mono uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Case Studies */}
      <section ref={portfolioRef} className="py-16 px-5 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mb-10"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-3 font-display tracking-tight text-black">Case Studies</motion.h2>
            <motion.div variants={fadeInUp} className="h-1 w-16 bg-black"></motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              { title: "FLI Email Bot",             desc: "AI email assistant with Telegram approval flow.",            tag: "AI + n8n",           icon: Terminal },
              { title: "YouTube → Shorts Pipeline", desc: "Automated short-form content engine via Submagic API.",      tag: "Content Automation", icon: FileVideo },
              { title: "Lead Gen Workflow",          desc: "Scrape, enrich and outreach pipeline built in n8n.",        tag: "Lead Generation",    icon: Code2 }
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="group flex flex-col justify-between p-8 bg-white border border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.12)] transition-all duration-300 min-h-[300px] cursor-pointer"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-2.5 bg-white text-black border border-gray-200 group-hover:border-black transition-colors">
                      <project.icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-mono px-3 py-1.5 bg-white text-gray-600 border border-gray-200">{project.tag}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-display tracking-tight text-black">{project.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{project.desc}</p>
                </div>
                <button
                  onClick={() => setActiveProject(project.title)}
                  className="mt-6 flex items-center text-xs font-bold text-black uppercase tracking-wider hover:gap-3 transition-all duration-200"
                >
                  View Pipeline <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Custom Workflows */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mt-14 pt-10 border-t border-gray-200 text-center"
          >
            <h3 className="text-xl font-bold font-display text-black mb-1">Custom Workflows Available</h3>
            <p className="text-sm text-gray-400 mb-6">Don't see what you need? I build fully bespoke automation systems tailored to your business.</p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {["CRM Automation", "WhatsApp Bots", "Booking Systems", "AI Voice Agents", "Social Media Automation", "Custom API Integrations"].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-black text-white text-sm font-medium rounded-full">{tag}</span>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="text-sm text-gray-500 hover:text-black transition-colors duration-200 font-medium"
            >
              Have something else in mind? → Get in touch
            </a>
          </motion.div>

        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Footer CTA */}
      <section className="py-20 px-5 text-center bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display tracking-tight text-black">Ready to automate your business?</h2>
          <p className="text-gray-400 mb-8 text-base">Most clients see results within the first week.</p>
          <Button
            size="lg"
            className="h-14 px-10 text-lg bg-black hover:bg-gray-800 text-white font-bold rounded-none transition-all duration-200"
            asChild
          >
            <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">
              Hire Me on Fiverr
              <ArrowRight className="w-5 h-5 ml-3" />
            </a>
          </Button>
        </motion.div>
      </section>

      {/* About */}
      <section className="py-16 px-5 bg-[#F5F5F5] border-y border-gray-200">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-8 items-start"
          >
            {/* Profile photo placeholder */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gray-300 border-2 border-gray-200 overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-full h-full text-gray-400" fill="currentColor">
                  <circle cx="40" cy="30" r="16" />
                  <ellipse cx="40" cy="70" rx="26" ry="18" />
                </svg>
              </div>
            </div>

            {/* Text */}
            <div className="pl-0 sm:pl-2 border-l-0 sm:border-l-4 sm:border-black py-1">
              <h2 className="text-xs font-bold mb-4 text-gray-400 font-mono tracking-widest uppercase">About</h2>
              <p className="text-base md:text-lg leading-[1.7] text-gray-600 font-medium">
                <span className="text-black">I'm an automation specialist focused on building reliable, scalable systems using n8n, AI integrations, and custom APIs.</span> Whether you need to automate your inbox, repurpose content at scale, or build a full lead gen engine — I design workflows that run 24/7 without babysitting. Based remotely, working with clients worldwide.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <div id="contact">
        <ContactForm />
      </div>

      <footer className="py-6 px-5 text-center text-xs font-mono text-gray-400 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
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
