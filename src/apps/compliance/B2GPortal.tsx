import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/src/components/ui/GlassCard';
import { FileText, ShieldCheck, Download, ExternalLink, Search } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const DOCUMENTS = [
  { id: 'nib', title: "Nomor Induk Berusaha (NIB)", status: "Active", date: "2024-01-15", category: "Legal" },
  { id: 'kbli', title: "KBLI Update 2026", status: "Verified", date: "2026-03-10", category: "Compliance" },
  { id: 'halal', title: "Sertifikasi Halal Indonesia", status: "Active", date: "2023-11-20", category: "Ethical" },
  { id: 'tkdn', title: "Sertifikat TKDN IT Systems", status: "Pending Review", date: "2026-04-01", category: "Technical" },
];

export function B2GPortal() {
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const suggestion = "TKDN IT Infrastructure";
      let i = 0;
      const typeInterval = setInterval(() => {
        setSearchQuery(suggestion.slice(0, i + 1));
        i++;
        if (i === suggestion.length) clearInterval(typeInterval);
      }, 50)
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-serif italic gold-gradient">Government Compliance</h2>
          <p className="text-champagne/40 font-light">Official legal repository for Inaproc & LPSE procurement.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
           <div className="relative flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repository..." 
                className="w-full bg-onyx/50 border border-gold/20 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              {searchQuery && (
                <motion.span 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-gold/40"
                >
                  AI SUGGESTION
                </motion.span>
              )}
           </div>
           <button className="p-2 liquid-glass rounded-full text-gold">
              <Download className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="md:col-span-2 space-y-4">
            {DOCUMENTS.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-5 hover:bg-gold/5 transition-colors cursor-pointer group">
                   <div className="flex items-center gap-6">
                      <div className="w-12 h-12 liquid-glass flex items-center justify-center rounded-xl text-gold/60 group-hover:text-gold transition-colors">
                         <FileText className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                         <div className="flex justify-between items-start">
                            <h4 className="font-serif text-lg">{doc.title}</h4>
                            <span className={cn(
                              "text-[10px] px-2 py-0.5 rounded-full border",
                              doc.status === 'Active' || doc.status === 'Verified' ? "border-green-400/40 text-green-400" : "border-gold/40 text-gold"
                            )}>
                              {doc.status}
                            </span>
                         </div>
                         <div className="flex gap-4 mt-2 text-[10px] uppercase tracking-widest text-champagne/40">
                            <span>Category: {doc.category}</span>
                            <span>Issued: {doc.date}</span>
                         </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-champagne/20 group-hover:text-gold transition-colors" />
                   </div>
                </GlassCard>
              </motion.div>
            ))}
         </div>

         <div className="space-y-6">
            <GlassCard className="bg-gold/5 border-gold/30">
               <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck className="w-6 h-6 text-gold" />
                  <h5 className="font-serif italic text-xl">Verification Status</h5>
               </div>
               <p className="text-sm text-champagne/60 font-light mb-6">
                  Your credentials are currently authenticated for state-level procurement. TKDN certification update is in progress.
               </p>
               <div className="space-y-3">
                  <StatusLine label="OSS Integrity" active />
                  <StatusLine label="Tax Compliance" active />
                  <StatusLine label="TKDN Threshold" />
               </div>
            </GlassCard>

            <GlassCard className="p-0 overflow-hidden">
               <div className="bg-onyx/50 p-6">
                  <h5 className="font-serif italic mb-2">Request Audit</h5>
                  <p className="text-xs text-champagne/40">Generate a comprehensive compliance report for LPSE submission.</p>
               </div>
               <button className="w-full py-4 bg-gold text-onyx font-medium text-sm hover:brightness-110 transition-all">
                  Generate Report
               </button>
            </GlassCard>
         </div>
      </div>
    </div>
  );
}

function StatusLine({ label, active }: { label: string, active?: boolean }) {
  return (
    <div className="flex items-center justify-between text-xs">
       <span className="text-champagne/40">{label}</span>
       <span className={active ? "text-green-400" : "text-gold animate-pulse"}>
          {active ? "AUTHENTICATED" : "PROCESSING"}
       </span>
    </div>
  );
}
