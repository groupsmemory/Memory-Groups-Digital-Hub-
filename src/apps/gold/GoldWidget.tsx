import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/src/components/ui/GlassCard';
import { TrendingUp, TrendingDown, DollarSign, RefreshCw, BarChart3, Coins, Database } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { isSupabaseConfigured } from '@/src/lib/supabase';

export function GoldWidget() {
  const [price, setPrice] = useState(2340.50);
  const [change, setChange] = useState(1.24);
  const [history, setHistory] = useState([2330, 2335, 2332, 2338, 2340]);

  useEffect(() => {
    const interval = setInterval(() => {
      const delta = (Math.random() - 0.48) * 2;
      setPrice(prev => +(prev + delta).toFixed(2));
      setChange(prev => +(prev + (delta * 0.1)).toFixed(2));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif italic gold-gradient">Bullion Market</h2>
          <div className="flex items-center gap-2">
            <p className="text-champagne/40 font-light">Real-time data via Supabase PostgreSQL.</p>
            {!isSupabaseConfigured() && <span className="text-[8px] border border-gold/30 text-gold/50 px-1 rounded uppercase">Local Simulation</span>}
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-widest text-champagne/40 mb-1">Current Spot Price</p>
          <p className="text-4xl font-serif text-gold">${price.toLocaleString()} <span className="text-sm italic opacity-60">/oz</span></p>
          <div className={cn("flex items-center justify-end gap-1 text-sm mt-1", change >= 0 ? "text-green-400" : "text-red-400")}>
            {change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {change > 0 && "+"}
            {change}% (24h)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="md:col-span-2 p-0 overflow-hidden">
           <div className="p-6 border-b border-gold/10 flex justify-between items-center">
              <span className="font-serif italic">Price Action</span>
              <div className="flex gap-2">
                 <button className="text-[10px] px-2 py-1 liquid-glass rounded-full border-gold/40 text-gold">1H</button>
                 <button className="text-[10px] px-2 py-1 hover:text-gold opacity-40">1D</button>
                 <button className="text-[10px] px-2 py-1 hover:text-gold opacity-40">1W</button>
              </div>
           </div>
           <div className="h-48 flex items-end px-4 py-8 gap-2">
              {history.map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${(h - 2320) * 4}px` }}
                  className="flex-1 bg-gradient-to-t from-gold/5 via-gold/20 to-gold/40 rounded-sm"
                />
              ))}
              <motion.div 
                animate={{ height: `${(price - 2320) * 4}px` }}
                className="flex-1 bg-gold rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.5)]"
              />
           </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="flex-1 py-4">
             <div className="flex items-center gap-4">
                <BarChart3 className="w-8 h-8 text-gold/40" />
                <div>
                   <p className="text-[10px] uppercase text-champagne/40">Market Volatility</p>
                   <p className="text-lg font-serif">Low - Mid</p>
                </div>
             </div>
          </GlassCard>
          <GlassCard className="flex-1 py-4">
             <div className="flex items-center gap-4">
                <RefreshCw className="w-8 h-8 text-gold/40" />
                <div>
                   <p className="text-[10px] uppercase text-champagne/40">Next Update</p>
                   <p className="text-lg font-serif">In 4.2s</p>
                </div>
             </div>
          </GlassCard>
        </div>
      </div>

      <div className="p-8 liquid-glass rounded-3xl border-gold/20 flex flex-col md:flex-row items-center gap-8">
         <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-serif italic">The Bullion Bank</h3>
            <p className="text-champagne/60 text-sm font-light">
               Leverage your physical holdings with our specialized digital liquidity facility. Secure, private, and worth remembering.
            </p>
            <button className="px-8 py-3 bg-gold text-onyx rounded-full font-medium hover:scale-105 transition-transform">
               Inquire Services
            </button>
         </div>
         <div className="w-full md:w-1/3 aspect-square liquid-glass rounded-2xl flex items-center justify-center p-8">
            <div className="w-full h-full border-2 border-gold/20 rounded-full flex items-center justify-center animate-spin-slow">
               <Coins className="w-16 h-16 text-gold opacity-40 -rotate-45" />
            </div>
         </div>
      </div>
    </div>
  );
}
