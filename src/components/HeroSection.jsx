import { motion } from 'framer-motion';
import { CloudRain, Sparkles, SunMedium } from 'lucide-react';

function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/10 px-5 py-8 shadow-glow backdrop-blur-xl sm:px-8 sm:py-10"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 via-transparent to-accent-500/20" />
      <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-brand-100/80">Fashun Forecast</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Discover the latest fashion trends styled for your weather.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-50/80 sm:text-lg">
            Search any city or use your current location to get trend-led outfit ideas that match the temperature, conditions, and mood of the moment.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {[
            { icon: SunMedium, title: 'Heat-ready looks', text: 'Breathable layers, sheer textures, and resort-inspired tailoring.' },
            { icon: CloudRain, title: 'Rain-smart styling', text: 'Weatherproof outerwear with polished silhouettes and trending proportions.' },
            { icon: Sparkles, title: 'Trend signals', text: 'Each outfit includes the fashion movement driving the recommendation.' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl bg-black/20 p-4">
              <item.icon className="h-6 w-6 text-accent-300" />
              <h2 className="mt-3 text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-1 text-base text-brand-50/75">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default HeroSection;
