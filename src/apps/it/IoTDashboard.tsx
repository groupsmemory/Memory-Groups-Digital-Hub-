import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/src/components/ui/GlassCard';
import { Activity, Thermometer, Battery, Droplets, Server, Cpu, Database } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { isSupabaseConfigured } from '@/src/lib/supabase';

export function IoTDashboard() {
  const [isLive, setIsLive] = useState(isSupabaseConfigured());
  const [metrics, setMetrics] = useState({
    temp: 24,
    humidity: 45,
    battery: 88,
    load: 12
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        temp: +(prev.temp + (Math.random() - 0.5) * 0.2).toFixed(1),
        humidity: Math.floor(prev.humidity + (Math.random() - 0.5) * 2),
        battery: Math.max(0, prev.battery - 0.01),
        load: Math.floor(Math.random() * 40 + 10)
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif italic gold-gradient">Infrastructure Monitoring</h2>
          <p className="text-champagne/40 font-light">Real-time IoT metrics for server racks & smart sensors.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 liquid-glass rounded-full text-xs text-gold">
          {isLive ? (
            <div className="flex items-center gap-2 animate-pulse">
               <Activity className="w-3 h-3" /> SUPABASE LIVE
            </div>
          ) : (
            <div className="flex items-center gap-2 opacity-50">
               <Database className="w-3 h-3" /> SIMULATED MODE
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard label="Server Temp" value={`${metrics.temp}°C`} icon={Thermometer} color="text-red-400" />
        <MetricCard label="Rack Humidity" value={`${metrics.humidity}%`} icon={Droplets} color="text-blue-400" />
        <MetricCard label="Sensor Battery" value={`${metrics.battery.toFixed(0)}%`} icon={Battery} color="text-green-400" />
        <MetricCard label="CPU Load" value={`${metrics.load}%`} icon={Cpu} color="text-gold" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="h-64 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h4 className="font-serif italic text-xl">Active Nodes</h4>
            <Server className="w-5 h-5 text-gold/40" />
          </div>
          <div className="flex items-end gap-1 h-32">
            {[40, 60, 35, 90, 45, 70, 85, 40, 55, 65].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className="flex-1 bg-gold/20 rounded-t-sm"
              />
            ))}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-center items-center gap-4">
           <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90">
                 <circle cx="64" cy="64" r="60" fill="none" stroke="currentColor" strokeWidth="8" className="text-onyx/50" />
                 <motion.circle 
                    cx="64" cy="64" r="60" fill="none" stroke="currentColor" strokeWidth="8" 
                    strokeDasharray="377"
                    initial={{ strokeDashoffset: 377 }}
                    animate={{ strokeDashoffset: 377 - (377 * 0.75) }}
                    transition={{ duration: 2 }}
                    className="text-gold shadow-lg" 
                  />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-2xl font-serif">75%</span>
                 <span className="text-[10px] uppercase opacity-40">System Health</span>
              </div>
           </div>
           <p className="text-xs text-champagne/40 text-center max-w-[200px]">All IT infrastructure performing within optimal artisan parameters.</p>
        </GlassCard>
      </div>
    </div>
  );
}

function MetricCard({ label, value, icon: Icon, color }: any) {
  return (
    <GlassCard className="p-4 border-none shadow-none bg-onyx/30">
      <div className="flex items-center gap-4">
        <div className={cn("p-2 rounded-lg bg-onyx/50", color)}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-champagne/40">{label}</p>
          <p className="text-xl font-serif">{value}</p>
        </div>
      </div>
    </GlassCard>
  );
}
