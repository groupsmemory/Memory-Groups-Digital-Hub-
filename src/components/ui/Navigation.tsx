import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Cpu, Coins, Droplets, Shirt, ShieldCheck, LayoutDashboard } from 'lucide-react';

interface NavigationProps {
  currentPillar: string;
  onPillarChange: (pillar: string) => void;
}

export const PILLARS = [
  { id: 'home', label: 'Ecosystem Hub', icon: LayoutDashboard },
  { id: 'it', label: 'Tech & IoT', icon: Cpu },
  { id: 'gold', label: 'Investment', icon: Coins },
  { id: 'perfume', label: 'Sensory', icon: Droplets },
  { id: 'textile', label: 'Material', icon: Shirt },
  { id: 'compliance', label: 'B2G portal', icon: ShieldCheck },
];

export function Navigation({ currentPillar, onPillarChange }: NavigationProps) {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="liquid-glass px-4 py-3 rounded-full flex items-center gap-2 md:gap-4 border-white/5"
      >
        {PILLARS.map((pill) => {
          const Icon = pill.icon;
          const isActive = currentPillar === pill.id;
          
          return (
            <button
              key={pill.id}
              onClick={() => onPillarChange(pill.id)}
              className={cn(
                "relative p-3 rounded-full transition-all duration-300 group",
                isActive ? "text-gold" : "text-white/40 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5 md:w-6 md:h-6" />
              <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 liquid-glass rounded text-[10px] uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                {pill.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white/5 rounded-full -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
}
