import { useState, useEffect } from "react";
import {
  ShieldCheck,
  Menu,
  X,
  KeyRound,
  ChevronRight,
} from "lucide-react";
import GithubIcon from "./GithubIcon";

export default function Navbar({ onOpenApiKeyModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Live Sandbox", href: "#sandbox" },
    { name: "Patterns", href: "#quickstart" },
    { name: "Threat Matrix", href: "#threats" },
    { name: "Architecture", href: "#architecture" },
    { name: "Comparison", href: "#benchmarks" },
    { name: "Pricing Demo", href: "#pricing" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? "bg-zinc-950/90 backdrop-blur-md border-zinc-800/80"
          : "bg-zinc-950 border-zinc-800/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors">
              <ShieldCheck className="w-4 h-4 text-emerald-400 stroke-[1.5]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-zinc-100 tracking-tight text-base font-mono">
                NoBot
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-medium rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400">
                Sandbox
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 pl-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-2.5 py-1 text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60 rounded-md transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Sandbox Status Pill */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-900/80 border border-zinc-800 text-[11px] font-mono text-zinc-400">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-zinc-300">Client Sandbox</span>
            <span className="text-zinc-600">|</span>
            <span className="text-emerald-400 font-mono">Local Heuristics</span>
          </div>

          {/* GitHub Repo */}
          <a
            href="https://github.com/niloykm/Nobot"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-zinc-400 hover:text-zinc-100 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 rounded-md transition-colors"
            title="View on GitHub"
            aria-label="View NoBot on GitHub"
          >
            <GithubIcon className="w-4 h-4" />
            <span className="hidden xl:inline">GitHub</span>
          </a>

          {/* Demo API Key Modal Trigger */}
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-mono rounded-md transition-colors shadow-sm font-semibold"
          >
            <KeyRound className="w-4 h-4 stroke-[1.5]" />
            <span>Demo API Key</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="px-2.5 py-1 text-xs font-mono font-medium bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-md"
          >
            Demo Key
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-zinc-400 hover:text-zinc-100 rounded-md border border-zinc-800 bg-zinc-900"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 stroke-[1.5]" />
            ) : (
              <Menu className="w-4 h-4 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-zinc-800 bg-zinc-950/95 px-4 py-3 space-y-1">
          <div className="flex items-center gap-2 py-2 px-2 text-[11px] font-mono text-zinc-400 border-b border-zinc-800/80 mb-2">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Client Sandbox</span>
            <span className="text-zinc-600">·</span>
            <span className="text-emerald-400 font-mono">Local Heuristics</span>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm text-zinc-300 hover:text-emerald-400 hover:bg-zinc-900/60 rounded-md transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/niloykm/Nobot"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 text-sm font-mono text-zinc-400 hover:text-zinc-100 rounded-md"
          >
            <span className="flex items-center gap-2">
              <GithubIcon className="w-4 h-4" />
              GitHub Repository
            </span>
            <ChevronRight className="w-4 h-4 stroke-[1.5] text-zinc-600" />
          </a>
        </div>
      )}
    </header>
  );
}
