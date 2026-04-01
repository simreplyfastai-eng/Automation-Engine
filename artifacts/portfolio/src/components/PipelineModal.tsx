import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Mail, Bot, MessageSquare, Send, Clock, Rss, Link2,
  Scissors, CheckCircle2, Globe, Database, Table2, Brain, MailOpen
} from "lucide-react";

interface PipelineNode {
  icon: React.ElementType;
  label: string;
}

interface ProjectData {
  nodes: PipelineNode[];
  bullets: string[];
}

const PROJECTS: Record<string, ProjectData> = {
  "FLI Email Bot": {
    nodes: [
      { icon: Mail,          label: "Gmail Trigger" },
      { icon: Bot,           label: "AI Agent (Claude)" },
      { icon: MessageSquare, label: "Telegram Approval" },
      { icon: Send,          label: "Gmail Send" },
    ],
    bullets: [
      "Monitors your inbox 24/7 and categorises every inbound email by priority and intent",
      "Drafts intelligent replies using Claude AI, trained on your tone and communication style",
      "Routes each draft through Telegram for one-tap human approval before anything is sent",
    ],
  },
  "YouTube → Shorts Pipeline": {
    nodes: [
      { icon: Clock,         label: "Schedule Trigger" },
      { icon: Rss,           label: "YouTube RSS Feed" },
      { icon: Link2,         label: "Extract Video ID" },
      { icon: Scissors,      label: "Submagic API" },
      { icon: CheckCircle2,  label: "Short-Form Content Ready" },
    ],
    bullets: [
      "Detects new YouTube uploads automatically via RSS and extracts full video metadata",
      "Submits footage to the Submagic API for AI-driven short-form clip generation",
      "Delivers Shorts-ready content directly to your storage or posting queue — zero manual steps",
    ],
  },
  "Lead Gen Workflow": {
    nodes: [
      { icon: Globe,    label: "Apollo Scrape" },
      { icon: Database, label: "Enrich Data" },
      { icon: Table2,   label: "Google Sheets" },
      { icon: Brain,    label: "AI Personalisation" },
      { icon: MailOpen, label: "Email Outreach" },
    ],
    bullets: [
      "Scrapes targeted prospect lists from Apollo based on your ICP filters and job titles",
      "Enriches each lead with company context, LinkedIn signals, and verified email addresses",
      "Generates hyper-personalised outreach copy using AI and fires the emails automatically",
    ],
  },
};

interface Props {
  projectTitle: string | null;
  onClose: () => void;
}

function Connector() {
  return (
    <div className="flex-shrink-0 flex items-center" style={{ width: 48 }}>
      <div className="pipeline-connector" />
    </div>
  );
}

function Node({ icon: Icon, label }: PipelineNode) {
  return (
    <div className="flex-shrink-0 flex flex-col items-center gap-2">
      <div
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-white/10 bg-[#1a1a1a]"
        style={{ boxShadow: "0 0 20px rgba(255,255,255,0.04)" }}
      >
        <Icon className="w-4 h-4 text-white/60 flex-shrink-0" strokeWidth={1.5} />
        <span className="text-xs font-mono text-white whitespace-nowrap tracking-wide">{label}</span>
      </div>
    </div>
  );
}

export default function PipelineModal({ projectTitle, onClose }: Props) {
  const data = projectTitle ? PROJECTS[projectTitle] : null;

  useEffect(() => {
    if (!projectTitle) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [projectTitle, onClose]);

  return (
    <AnimatePresence>
      {projectTitle && data && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
          onClick={onClose}
        >
          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl rounded-xl border border-white/10 overflow-hidden"
            style={{ background: "#0a0a0a", boxShadow: "0 0 80px rgba(255,255,255,0.06), 0 0 0 1px rgba(255,255,255,0.06)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-white/5">
              <div>
                <p className="text-[10px] font-mono tracking-[0.2em] text-white/30 uppercase mb-1">Pipeline Diagram</p>
                <h2 className="text-xl font-bold text-white font-display">{projectTitle}</h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Pipeline */}
            <div className="px-8 py-10 overflow-x-auto">
              <div className="flex items-center min-w-max mx-auto" style={{ width: "fit-content" }}>
                {data.nodes.map((node, i) => (
                  <React.Fragment key={i}>
                    <Node {...node} />
                    {i < data.nodes.length - 1 && <Connector />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="mx-8 border-t border-white/5" />

            {/* Bullets */}
            <div className="px-8 py-8">
              <p className="text-[10px] font-mono tracking-[0.2em] text-white/30 uppercase mb-5">What This System Delivers</p>
              <ul className="space-y-3">
                {data.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-white/60 leading-relaxed">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle grid overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
