"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, FolderGit2, GitBranch, Cpu, ShieldCheck } from "lucide-react";

const projectsData = [
  {
    title: "Career Days Platform",
    repo: "sourcingsquare-com/career-days",
    desc: "A comprehensive career event hosting platform facilitating real-time networking, virtual company booth interactions, and streamlined candidate application pipelines."
  },
  {
    title: "Admin App Career Days",
    repo: "sourcingsquare-com/admin-app-careerdays",
    desc: "Centralized administrative orchestration panel for provisioning virtual recruitment events, configuring global timelines, and evaluating entry tracking streams."
  },
  {
    title: "Campaign Manager Engine",
    repo: "sourcingsquare-com/campaign-manager",
    desc: "A performance-focused marketing automation utility built for deploying, tracing, and aggregating target telemetry conversions across multiple digital node streams."
  },
  {
    title: "Employer Operations Portal",
    repo: "sourcingsquare-com/employer-dashboard",
    desc: "An enterprise-grade recruiter space designed for organizing open listings, screening applicant score matrices, and tracking collaborative interview sequences."
  },
  {
    title: "Core Admin System Control",
    repo: "sourcingsquare-com/admin-app",
    desc: "A robust structural system baseline layout running precise client privilege control frameworks, platform utility modules, and system process tracking logs."
  },
  {
    title: "Quiz Genius AI Engine",
    repo: "Shazzi00/quiz-genius-ai",
    desc: "An intelligent evaluation processor leveraging machine learning integration layers to dynamically generate tailored questionnaires and evaluate performance metrics."
  },
  {
    title: "Dynamic CV Tailor Suite",
    repo: "Shazzi00/cv-tailor-engine",
    desc: "An automated resume customization system using contextual semantic profiling models to dynamically cross-reference and adapt applicant metrics against targeted job matrices."
  },
  {
    title: "Coffee Shop ",
    repo: "Shazzi00/coffee-shop-portal",
    desc: "A high-fidelity headless e-commerce interface equipped with instant state-driven order selections, interactive cart managers, and asynchronous processing tunnels."
  },
  {
    title: "Publisher Monetization Grid",
    repo: "sourcingsquare-com/publisher-dashboard",
    desc: "A high-throughput platform interface optimized for tracking publisher spaces, advertisement delivery networks, and real-time revenue telemetry tracking charts."
  },
  {
    title: "Client B2B Relationship Hub",
    repo: "sourcingsquare-com/client-dashboard",
    desc: "A specialized enterprise portal layout displaying running roadmap visualizers, automated invoicing pipelines, and integrated feedback iteration tracking loops."
  }
];

const technologies = ["Next.js", "Tailwind CSS", "TypeScript"];

export default function ProjectsGrid() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (title: string, desc: string, index: number) => {
    const textToCopy = `Project Focus: ${title}\nArchitecture: ${desc}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section 
      id="projects" 
      className="min-h-screen py-16 lg:py-20 2xl:pt-[96px] 2xl:pb-[96px] flex flex-col justify-center 2xl:justify-start border-t border-gray-800/30 relative z-10"
    >
      {/* Outer distributed wrapper mapping screen areas vertically */}
      <div className="w-full h-full flex flex-col justify-between space-y-10 lg:space-y-12 2xl:space-y-16 my-auto">
        
        {/* 1. NEW TOP COMPONENT: Git Branch Ribbon (Cures upper dead space) */}
        <div className="flex items-center gap-3 font-mono text-[10px] text-gray-500 tracking-widest uppercase select-none border-b border-gray-800/40 pb-4">
          <GitBranch size={12} className="text-brand-teal" />
          <span>GIT_STATUS // BRANCH: <span className="text-white font-bold">production</span> // REMOTE: origin</span>
          <span className="ml-auto text-emerald-400 font-bold bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">VERIFIED_BUILD</span>
        </div>

        {/* Section Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-800/40 pb-6">
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-widest text-brand-teal font-mono font-bold flex items-center gap-2">
              <FolderGit2 size={14} className="animate-pulse" />
              02 . Repositories Showcase
            </h2>
            <p className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
              Featured <span className="text-brand-teal">Projects</span>
            </p>
          </div>
          <span className="font-mono text-[11px] text-gray-500 bg-gray-950/40 border border-gray-900 px-3 py-1.5 rounded-lg select-none">
            TOTAL_WORK_LOAD // 10_MODULES_ACTIVE
          </span>
        </div>

        {/* Core Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-5">
          {projectsData.map((project, idx) => (
            <div
              key={idx}
              className="bg-gray-950/40 border border-gray-900/90 rounded-2xl p-5 flex flex-col justify-between hover:border-gray-800 transition-all duration-300 relative group overflow-hidden shadow-lg backdrop-blur-sm"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-0.5 max-w-[75%]">
                    <h3 className="text-sm font-black text-white tracking-tight uppercase group-hover:text-brand-teal transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[10px] font-mono text-gray-600 truncate">
                      {project.repo}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(project.title, project.desc, idx)}
                      className="p-2 rounded-xl bg-gray-900/50 border border-gray-800 text-gray-500 hover:text-brand-teal hover:border-brand-teal/30 transition-all cursor-pointer relative"
                      title="Copy details to clipboard"
                    >
                      <AnimatePresence mode="wait">
                        {copiedIndex === idx ? (
                          <motion.div
                            key="check"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <Check size={13} className="text-emerald-400" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="copy"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <Copy size={13} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>

                    <a
                      href="https://github.com/Shazzi00"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-gray-900/50 border border-gray-800 text-gray-500 hover:text-white hover:border-brand-teal/30 transition-all cursor-pointer flex items-center justify-center"
                      title="View deployment origin"
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="13" 
                        height="13" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      >
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                    </a>
                  </div>
                </div>

                <p className="text-gray-400 text-xs leading-relaxed font-normal min-h-[60px] pb-4">
                  {project.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-gray-900/60 pt-3.5 mt-auto">
                {technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-mono bg-gray-950/80 text-gray-500 border border-gray-900 px-2.5 py-1 rounded-md tracking-wide"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 2. NEW BOTTOM COMPONENT: CI/CD Pipeline Metrics Dashboard Bar (Cures baseline dead space) */}
        <div className="border-t border-b border-gray-800/40 bg-gray-950/10 backdrop-blur-[1px] py-3.5 hidden xl:flex justify-between items-center px-4 font-mono text-[10px] text-gray-500 select-none">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Cpu size={12} className="text-brand-teal" />
              <span>ENVIRONMENT: <span className="text-gray-400">PRODUCTION // EDGE</span></span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={12} className="text-brand-teal" />
              <span>TESTS: <span className="text-gray-400">98.4% PASS RATE</span></span>
            </div>
          </div>
          
          <div className="flex items-center gap-5">
            <div>
              <span>DEPLOY_SPEED: <span className="text-emerald-400 font-bold">14.2s</span></span>
            </div>
            <div>
              <span>CDN: <span className="text-gray-400">VERCEL / GLOBAL</span></span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}