import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation, PILLARS } from './components/ui/Navigation';
import { GlassCard } from './components/ui/GlassCard';
import { IoTDashboard } from './apps/it/IoTDashboard';
import { GoldWidget } from './apps/gold/GoldWidget';
import { ScentQuiz } from './apps/sensory/ScentQuiz';
import { TextileCatalog } from './apps/material/TextileCatalog';
import { B2GPortal } from './apps/compliance/B2GPortal';
import { ArrowRight, ChevronRight, Cpu, Coins, Droplets, Shirt, ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentPillar, setCurrentPillar] = useState('home');

  const renderContent = () => {
    switch (currentPillar) {
      case 'home':
        return <HomeView onNavigate={setCurrentPillar} />;
      case 'it':
        return <IoTDashboard />;
      case 'gold':
        return <GoldWidget />;
      case 'perfume':
        return <ScentQuiz />;
      case 'textile':
        return <TextileCatalog />;
      case 'compliance':
        return <B2GPortal />;
      default:
        return (
          <GlassCard className="min-h-[60vh] flex flex-col items-center justify-center text-center">
            <h2 className="text-4xl font-serif italic gold-gradient mb-4">
              {PILLARS.find(p => p.id === currentPillar)?.label}
            </h2>
            <p className="text-champagne/60 max-w-md">
              Initializing functional modules for {currentPillar}... 
              Standby for ecosystem sync.
            </p>
            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => setCurrentPillar('home')}
                className="px-6 py-2 border border-champagne/20 rounded-full text-sm hover:bg-gold hover:text-onyx transition-all"
              >
                Back to Hub
              </button>
            </div>
          </GlassCard>
        );
    }
  };


  return (
    <div className="min-h-screen selection:bg-gold/30 selection:text-white pb-32 overflow-x-hidden relative bg-[#0F0F0F]">
      {/* Glassmorphism Background Elements */}
      <div className="fixed top-[-100px] left-[-100px] w-[600px] h-[600px] bg-gold opacity-[0.05] rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-mocha opacity-[0.05] rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" />
      
      {/* Top Navigation Bar */}
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 py-8 border-b border-white/5 backdrop-blur-md bg-white/5">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPillar('home')}>
          <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center font-serif text-onyx font-bold">M</div>
          <span className="font-serif text-xl tracking-[0.2em] text-gold uppercase hidden md:block">Memory Groups</span>
        </div>
        <div className="flex space-x-6 md:space-x-10 text-[10px] uppercase tracking-[0.3em] font-light text-champagne/60">
          <button onClick={() => setCurrentPillar('gold')} className="hover:text-gold transition-colors">B2C Lux</button>
          <button onClick={() => setCurrentPillar('it')} className="hover:text-gold transition-colors">B2B Web</button>
          <button onClick={() => setCurrentPillar('compliance')} className="hover:text-gold transition-colors">Compliance</button>
        </div>
        <div className="px-5 py-2 border border-gold/30 rounded-full text-[9px] uppercase tracking-widest text-gold hidden sm:block">
          Custodian Access
        </div>
      </nav>

      <Navigation currentPillar={currentPillar} onPillarChange={setCurrentPillar} />

      <main className="max-w-7xl mx-auto px-6 pt-12 md:pt-16 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPillar}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}


function HomeView({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <header className="relative z-10 py-6">
        <h1 className="font-serif text-5xl md:text-8xl leading-tight text-white mb-4">
          The <span className="italic text-gold">Material</span> Legacy.
        </h1>
        <p className="max-w-2xl text-[11px] md:text-sm font-light text-white/50 tracking-[0.2em] uppercase leading-relaxed">
          Integrating Technology, Wealth, Sensory, and Textile in a single liquid-glass ecosystem.
        </p>
      </header>

      {/* Pillar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        <GlassCard delay={0.3} className="md:col-span-2 overflow-hidden border-white/10 bg-gradient-to-br from-white/5 to-gold/5">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-medium block">Strategic Vision / 01</span>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">Integrated <br/><span className="italic">Convergence</span></h2>
              <p className="text-champagne/50 font-light text-sm max-w-md leading-relaxed">
                PT Memory Groups Sejahtera harmonizes the tactile beauty of textiles and gold with the neural precision of IT infrastructure.
              </p>
              <button 
                onClick={() => onNavigate('gold')}
                className="inline-flex items-center gap-3 px-8 py-3 bg-gold text-onyx text-[10px] font-bold uppercase tracking-widest rounded-sm hover:brightness-110 transition-all"
              >
                Enter Ecosystem <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full md:w-1/2 aspect-[16/9] liquid-glass rounded-xl overflow-hidden relative border-white/5">
               <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-mocha/10" />
               <div className="flex items-center justify-center h-full text-white/10 italic font-serif text-3xl">
                  Memory_Core_v2
               </div>
            </div>
          </div>
        </GlassCard>

        <PillarTeaser 
          index="02"
          title="Neural Hub" 
          description="Real-time monitoring and artisan computing infrastructure."
          pill="it"
          onClick={() => onNavigate('it')}
          delay={0.4}
        />
        <PillarTeaser 
          index="03"
          title="Bullion Reserve" 
          description="Physical assets with digital-first transparency and liquidity."
          pill="gold"
          onClick={() => onNavigate('gold')}
          delay={0.5}
        />
        <PillarTeaser 
          index="04"
          title="Olfactory AI" 
          description="AI-curated fragrances for the digital connoisseur."
          pill="perfume"
          onClick={() => onNavigate('perfume')}
          delay={0.6}
        />
        <PillarTeaser 
          index="05"
          title="Material Honesty" 
          description="Innovative textiles exploring the micro-detail of fibers."
          pill="textile"
          onClick={() => onNavigate('textile')}
          delay={0.7}
        />
      </div>

      {/* Shared Footer Bar */}
      <footer className="relative z-20 flex flex-col md:flex-row items-center justify-between gap-6 px-12 py-12 border-t border-white/5 bg-white/5 backdrop-blur-md rounded-2xl">
        <div className="text-[9px] uppercase tracking-[0.3em] text-white/30 text-center md:text-left order-2 md:order-1">
          © 2024 PT Memory Groups Sejahtera • Headless Monorepo Core
        </div>
        <div className="text-xl font-serif text-gold italic tracking-wide order-1 md:order-2">
          Worth Remembering, TRETAN
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-[9px] uppercase tracking-[0.2em] text-white/30 order-3">
          <span>NIB: 1210202...</span>
          <span>TKDN: 42.5%</span>
          <span>Compliance: LPSE/KBLI</span>
        </div>
      </footer>
    </div>
  );
}

function PillarTeaser({ index, title, description, pill, onClick, delay }: any) {
  return (
    <GlassCard delay={delay} className="group hover:border-gold/40 cursor-pointer flex flex-col justify-between" onClick={onClick}>
       <div className="space-y-6">
          <span className="text-[10px] font-mono text-gold opacity-40 group-hover:opacity-100 transition-opacity">{index} / {pill.toUpperCase()}</span>
          <div className="space-y-3">
             <h3 className="text-2xl font-serif text-white">{title}</h3>
             <p className="text-champagne/50 text-xs font-light leading-relaxed">{description}</p>
          </div>
       </div>
       <div className="flex items-center justify-between mt-8">
          <div className="w-10 h-10 liquid-glass rounded-lg flex items-center justify-center text-gold/40 group-hover:text-gold transition-colors">
             {pill === 'it' && <Cpu className="w-5 h-5" />}
             {pill === 'gold' && <Coins className="w-5 h-5" />}
             {pill === 'perfume' && <Droplets className="w-5 h-5" />}
             {pill === 'textile' && <Shirt className="w-5 h-5" />}
          </div>
          <div className="flex items-center gap-2 text-gold/20 text-[9px] tracking-widest uppercase group-hover:text-gold transition-colors">
             Access <ChevronRight className="w-3 h-3" />
          </div>
       </div>
    </GlassCard>
  );
}


