import { motion } from 'motion/react';
import { GlassCard } from '@/src/components/ui/GlassCard';
import { Eye, Shirt, Sparkles, Layers } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const FABRICS = [
  {
    id: 1,
    name: "Obsidian Silk",
    description: "A dark, refractive weave inspired by technical elegance.",
    properties: ["High Breathability", "Static Resistant", "Artisan Weave"],
    macroTag: "Fiber Precision"
  },
  {
    id: 2,
    name: "Aether Linen",
    description: "Breathable, raw textures that celebrate material honesty.",
    properties: ["Sustainable", "Natural Cooling", "Soft Hand-feel"],
    macroTag: "Organic Integrity"
  },
  {
    id: 3,
    name: "Conductive Wool",
    description: "Integrating smart sensors into the fabric of daily life.",
    properties: ["Thermal Control", "Signal Reactive", "Smart Fiber"],
    macroTag: "IoT Integrated"
  }
];

export function TextileCatalog() {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-gold/10 pb-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-serif italic gold-gradient">Material Honesty</h2>
          <p className="text-champagne/40 font-light max-w-lg">
            Exploring the micro-detail of innovative fibers. Slow luxury meets technical weaving.
          </p>
        </div>
        <div className="flex gap-4">
           <FilterTag label="Eco-Cert" active />
           <FilterTag label="Tech-Weave" />
           <FilterTag label="Heritage" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {FABRICS.map((fabric, i) => (
          <GlassCard key={fabric.id} delay={i * 0.1} className="p-0 overflow-hidden group">
            <div className="aspect-[4/5] relative bg-onyx">
               <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-transparent z-10" />
               
               {/* Simulated Macro Visual */}
               <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity duration-700">
                  <div className="w-full h-full border-[0.5px] border-gold/20 scale-150 rotate-45" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.15)_0%,transparent_70%)]" />
               </div>

               <div className="absolute bottom-6 left-6 right-6 z-20 space-y-3">
                  <span className="text-[10px] uppercase tracking-widest text-gold">{fabric.macroTag}</span>
                  <h3 className="text-2xl font-serif">{fabric.name}</h3>
                  <p className="text-xs text-champagne/60 font-light italic">{fabric.description}</p>
               </div>

               <div className="absolute top-4 right-4 z-20">
                  <button className="p-2 liquid-glass rounded-full text-gold/60 hover:text-gold">
                    <Eye className="w-4 h-4" />
                  </button>
               </div>
            </div>
            <div className="p-6 bg-onyx/40 space-y-4">
               <div className="flex flex-wrap gap-2">
                  {fabric.properties.map(p => (
                    <span key={p} className="text-[9px] px-2 py-1 rounded border border-champagne/10 text-champagne/40 uppercase">
                      {p}
                    </span>
                  ))}
               </div>
               <button className="w-full py-2 border border-gold/20 rounded-full text-xs text-gold hover:bg-gold hover:text-onyx transition-all flex items-center justify-center gap-2">
                 Request Sample <Shirt className="w-3 h-3" />
               </button>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="bg-mocha/5 border-mocha/20">
         <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/3 relative">
               <div className="aspect-square liquid-glass rounded-3xl overflow-hidden flex items-center justify-center">
                  <Layers className="w-24 h-24 text-mocha opacity-30" />
                  <div className="absolute inset-0 bg-gradient-to-br from-mocha/20 to-transparent" />
               </div>
               <div className="absolute -top-4 -right-4 liquid-glass p-4 rounded-2xl rotate-12">
                  <Sparkles className="w-6 h-6 text-gold" />
               </div>
            </div>
            <div className="flex-1 space-y-6">
               <h3 className="text-3xl font-serif italic text-mocha">The Slow Luxury Pact</h3>
               <p className="text-champagne/60 leading-relaxed font-light">
                  Our textiles are more than just garments; they are artifacts of patience. By controlling every stage from fiber selection to hand-finishing, we ensure a legacy that lasts generations. Integrity is woven into every thread.
               </p>
               <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="space-y-1">
                     <p className="text-lg font-serif">100% Traceable</p>
                     <p className="text-xs text-mocha/60">Source transparency</p>
                  </div>
                  <div className="space-y-1">
                     <p className="text-lg font-serif">Low Impact</p>
                     <p className="text-xs text-mocha/60">Ecological responsibility</p>
                  </div>
               </div>
            </div>
         </div>
      </GlassCard>
    </div>
  );
}

function FilterTag({ label, active }: { label: string, active?: boolean }) {
  return (
    <button className={cn(
      "px-4 py-1 rounded-full text-xs transition-all border",
      active ? "bg-gold text-onyx border-gold" : "border-champagne/20 text-champagne/40 hover:border-champagne/60"
    )}>
      {label}
    </button>
  );
}
