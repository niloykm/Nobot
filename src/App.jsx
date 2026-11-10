import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import IntegrationStrip from "./components/IntegrationStrip";
import ThreatMatrix from "./components/ThreatMatrix";
import ArchitectureSection from "./components/ArchitectureSection";
import BenchmarksSection from "./components/BenchmarksSection";
import PricingSection from "./components/PricingSection";
import Footer from "./components/Footer";
import ApiKeyModal from "./components/ApiKeyModal";

export default function App() {
  const [apiKeyModalOpen, setApiKeyModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* Top Navbar */}
      <Navbar onOpenApiKeyModal={() => setApiKeyModalOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {/* Section 1: Hero & Real-Time Bot Detection Sandbox */}
        <Hero onOpenApiKeyModal={() => setApiKeyModalOpen(true)} />

        {/* Section 2: Framework Quickstart Strip */}
        <IntegrationStrip />

        {/* Section 3: Threat Coverage Bento Grid */}
        <ThreatMatrix />

        {/* Section 4: Architecture & Mechanics */}
        <ArchitectureSection />

        {/* Section 5: Real-World Latency & Accuracy Benchmarks */}
        <BenchmarksSection />

        {/* Section 6: Transparent Developer Pricing */}
        <PricingSection onOpenApiKeyModal={() => setApiKeyModalOpen(true)} />
      </main>

      {/* Section 7: Developer-Dense Technical Footer */}
      <Footer onOpenApiKeyModal={() => setApiKeyModalOpen(true)} />

      {/* API Key Modal */}
      <ApiKeyModal 
        isOpen={apiKeyModalOpen} 
        onClose={() => setApiKeyModalOpen(false)} 
      />
    </div>
  );
}
