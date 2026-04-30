import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '@/src/components/ui/GlassCard';
import { Sparkles, ArrowRight, RefreshCcw } from 'lucide-react';
import { getFragranceRecommendation } from '@/src/services/geminiService';

const QUESTIONS = [
  {
    id: 1,
    text: "Which environment resonates with you most?",
    options: ["Neon-lit server room", "Golden sunset over the desert", "Mist-covered library", "Old-world textile atelier"]
  },
  {
    id: 2,
    text: "What defines your legacy?",
    options: ["Inovating the future", "Preserving timeless value", "Creating emotional connections", "Crafting physical beauty"]
  },
  {
    id: 3,
    text: "Choose a material texture:",
    options: ["Cold polished steel", "Solid 24k gold", "Transparent liquid glass", "Hand-woven silk"]
  }
];

export function ScentQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      generateResult(newAnswers);
    }
  };

  const generateResult = async (finalAnswers: string[]) => {
    setLoading(true);
    const recommendation = await getFragranceRecommendation(finalAnswers);
    setResult(recommendation);
    setLoading(false);
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-serif italic gold-gradient">Scent Personality</h2>
        <p className="text-champagne/40 font-light mt-2">Discover your digital-sensory archetype through AI curation.</p>
      </div>

      <AnimatePresence mode="wait">
        {!result && !loading && (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <GlassCard className="p-8">
              <span className="text-[10px] uppercase tracking-widest text-gold mb-4 block">Question {step + 1} of {QUESTIONS.length}</span>
              <h3 className="text-2xl font-serif mb-8">{QUESTIONS[step].text}</h3>
              <div className="grid grid-cols-1 gap-3">
                {QUESTIONS[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    className="w-full text-left p-4 rounded-xl border border-champagne/10 hover:border-gold hover:bg-gold/5 transition-all group flex justify-between items-center"
                  >
                    <span className="text-champagne/80 group-hover:text-gold">{option}</span>
                    <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-[400px] gap-6"
          >
            <div className="relative">
              <Sparkles className="w-12 h-12 text-gold animate-pulse" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border-2 border-dashed border-gold/20 rounded-full"
              />
            </div>
            <p className="text-gold font-serif italic animate-pulse">Curating your sensory identity...</p>
          </motion.div>
        )}

        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <GlassCard className="text-center p-12 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.4em] text-gold/40">The Curator Recommends</span>
                <h3 className="text-5xl font-serif italic text-gold">{result.name}</h3>
              </div>
              <div className="py-4 border-y border-gold/10">
                <p className="text-sm uppercase tracking-widest text-champagne/40 mb-2">Key Notes</p>
                <p className="text-lg font-light italic">{result.notes}</p>
              </div>
              <p className="text-champagne/60 leading-relaxed max-w-md mx-auto italic">
                "{result.description}"
              </p>
              <div className="pt-8">
                <button 
                  onClick={reset}
                  className="flex items-center gap-2 text-gold/60 hover:text-gold transition-colors mx-auto text-sm"
                >
                  <RefreshCcw className="w-4 h-4" /> Recalibrate Identity
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
