import React from "react";
import { Github, Linkedin, Mail, FileText, ArrowUp, Snowflake } from "lucide-react";
import { TerminalRevealItem } from "./terminal";
import { useWinterTheme } from "@/context/winterThemeStore";

export const Footer: React.FC = () => {
  const { isWinterMode } = useWinterTheme();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 md:py-16 bg-transparent border-t dark:border-white/10 border-zinc-200 dark:text-zinc-400 text-zinc-600 text-xs relative overflow-hidden">
      {/* React Bits Dotted Pattern */}
      <div className="absolute inset-0 bg-dot-pattern pointer-events-none opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <TerminalRevealItem order={0}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b dark:border-white/5 border-zinc-200">
            {/* Brand Info */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-base font-bold dark:text-white text-zinc-900 tracking-tight">
                Santhosh Kannan
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 mt-0.5">
                Full Stack Developer · React & Python
              </span>
              <p className="text-xs dark:text-zinc-400 text-zinc-600 max-w-sm mt-2 leading-relaxed">
                Full Stack Software Developer based in Kerala, India. Building high-performance web applications, REST APIs, and digital products.
              </p>
            </div>

            {/* Navigation & Social Links */}
            <div className="flex flex-wrap justify-center gap-6 text-xs font-mono">
              <a
                href="https://github.com/santhoshkannan-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/santhosh-kannan-r/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href="mailto:santhoshkannan.dev@gmail.com"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
              >
                <Mail size={14} /> Email
              </a>
              <a
                href="/Santhosh_Kannan.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
              >
                <FileText size={14} /> Resume
              </a>
            </div>
          </div>
        </TerminalRevealItem>

        {/* Bottom copyright row */}
        <TerminalRevealItem order={1}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <p>© {new Date().getFullYear()} Santhosh Kannan. All rights reserved.</p>
              {isWinterMode && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-[10px]">
                  <Snowflake size={11} aria-hidden="true" />
                  Season's Greetings
                </span>
              )}
            </div>
            
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 transition-colors font-mono cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </TerminalRevealItem>
      </div>
    </footer>
  );
};

export default Footer;
