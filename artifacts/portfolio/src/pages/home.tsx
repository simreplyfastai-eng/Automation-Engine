import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, GitMerge, FileVideo, Users, ExternalLink, Zap, Terminal, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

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

  const scrollToPortfolio = () => {
    portfolioRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary overflow-x-hidden font-sans">
      {/* Background Noise & Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col items-center justify-center pt-20 pb-32 px-6">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center z-10"
        >
          <motion.div variants={fadeInUp} className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium tracking-wide font-mono uppercase">
            <Zap className="w-4 h-4" />
            <span>Available for new projects</span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter mb-8 leading-[1.05] font-display">
            Automation That Works <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary">While You Sleep</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            I build AI-powered workflows and n8n systems for businesses ready to scale.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-none shadow-[0_0_40px_rgba(0,255,255,0.2)] hover:shadow-[0_0_60px_rgba(0,255,255,0.4)] transition-all duration-300" onClick={scrollToPortfolio}>
              View My Work
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto border-primary/30 hover:border-primary hover:bg-primary/10 text-foreground rounded-none transition-all" asChild>
              <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">
                Hire Me on Fiverr
                <ExternalLink className="w-4 h-4 ml-2 opacity-70" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* What I Build */}
      <section className="py-32 px-6 relative border-t border-white/5 bg-black/40">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-4 font-display tracking-tight">What I Build</motion.h2>
              <motion.div variants={fadeInUp} className="h-1 w-20 bg-primary"></motion.div>
            </div>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-md md:text-right">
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
                className="group relative p-10 bg-card border border-white/5 hover:border-primary/50 transition-colors duration-500 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500"></div>
                <service.icon className="w-12 h-12 text-primary mb-8 relative z-10" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold mb-4 relative z-10 font-display">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed relative z-10 text-lg">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section ref={portfolioRef} className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-4 font-display tracking-tight">Case Studies</motion.h2>
            <motion.div variants={fadeInUp} className="h-1 w-20 bg-primary"></motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { title: "FLI Email Bot", desc: "AI email assistant with Telegram approval flow.", tag: "AI + n8n", icon: Terminal },
              { title: "YouTube → Shorts Pipeline", desc: "Automated short-form content engine via Submagic API.", tag: "Content Automation", icon: FileVideo },
              { title: "Lead Gen Workflow", desc: "Scrape, enrich and outreach pipeline built in n8n.", tag: "Lead Generation", icon: Code2 }
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group flex flex-col justify-between p-10 bg-card border border-white/5 hover:border-primary/30 transition-all duration-500 h-full min-h-[360px] cursor-pointer relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-10">
                    <div className="p-3 bg-white/5 text-primary rounded-none border border-white/5 group-hover:border-primary/20 transition-colors">
                      <project.icon className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-mono px-3 py-1.5 bg-white/5 text-primary border border-primary/20">{project.tag}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors font-display tracking-tight">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.desc}</p>
                </div>
                <div className="mt-8 flex items-center text-sm font-semibold text-white/40 group-hover:text-primary transition-colors relative z-10 uppercase tracking-wider">
                  View Pipeline <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-32 px-6 bg-black/60 border-y border-white/5 relative overflow-hidden">
        <div className="absolute right-[-10%] bottom-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        <div className="absolute left-[-10%] top-[-10%] w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none -z-10"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pl-6 border-l-4 border-primary/50 py-2"
          >
            <h2 className="text-xl md:text-2xl font-bold mb-8 text-primary font-mono tracking-tight uppercase">{"// System.Identity"}</h2>
            <p className="text-2xl md:text-4xl leading-[1.4] text-muted-foreground font-medium font-display">
              <span className="text-foreground">I'm an automation specialist focused on building reliable, scalable systems using n8n, AI integrations, and custom APIs.</span> Whether you need to automate your inbox, repurpose content at scale, or build a full lead gen engine — I design workflows that run 24/7 without babysitting. Based remotely, working with clients worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto relative z-10"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-10 font-display tracking-tight">Ready to automate your business?</h2>
          <Button size="lg" className="h-16 px-12 text-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-none shadow-[0_0_40px_rgba(0,255,255,0.2)] hover:shadow-[0_0_60px_rgba(0,255,255,0.4)] transition-all duration-300" asChild>
            <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">
              Hire Me on Fiverr
              <ArrowRight className="w-6 h-6 ml-3" />
            </a>
          </Button>
        </motion.div>
      </section>

      <footer className="py-8 px-6 text-center text-sm font-mono text-muted-foreground border-t border-white/5 bg-black/40">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Automation Specialist.</p>
          <p className="flex items-center gap-2 text-primary/80">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            All systems operational
          </p>
        </div>
      </footer>
    </div>
  );
}
