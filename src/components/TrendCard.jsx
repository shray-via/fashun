import { motion } from 'framer-motion';
import { Palette, Shirt, Sparkles } from 'lucide-react';

function TrendCard({ look, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="rounded-[28px] border border-white/10 bg-white/10 p-5 shadow-glow backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-brand-100/70">{look.occasion}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">{look.title}</h3>
        </div>
        <div className="rounded-2xl bg-black/20 p-3">
          <Sparkles className="h-5 w-5 text-accent-300" />
        </div>
      </div>

      <p className="mt-3 text-base font-medium text-accent-100">{look.vibe}</p>
      <p className="mt-3 text-base leading-relaxed text-brand-50/80">{look.description}</p>

      <div className="mt-5 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-brand-100/70">
            <Shirt className="h-4 w-4" />
            <p className="text-sm uppercase tracking-[0.2em]">Key pieces</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {look.pieces.map((piece) => (
              <span key={piece} className="rounded-full bg-black/20 px-3 py-2 text-sm text-brand-50">
                {piece}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 text-brand-100/70">
            <Palette className="h-4 w-4" />
            <p className="text-sm uppercase tracking-[0.2em]">Palette</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {look.palette.map((color) => (
              <span key={color} className="rounded-full bg-brand-500/20 px-3 py-2 text-sm text-brand-50">
                {color}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-accent-500/10 p-4 text-base text-accent-100">
        <span className="font-semibold text-white">Trend signal:</span> {look.trendSignal}
      </div>
    </motion.article>
  );
}

export default TrendCard;
