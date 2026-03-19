import { CloudRain, SunMedium } from 'lucide-react';

function StatusPanel({ title, subtitle, stats, currentWeather }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-100/70">Current style climate</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">{title}</h2>
          <p className="mt-2 text-base leading-relaxed text-brand-50/75">{subtitle}</p>
        </div>
        <div className="rounded-2xl bg-black/20 p-3">
          {currentWeather?.weather?.toLowerCase().includes('rain') ? (
            <CloudRain className="h-7 w-7 text-accent-300" />
          ) : (
            <SunMedium className="h-7 w-7 text-accent-300" />
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-black/20 p-4">
            <stat.icon className="h-5 w-5 text-brand-300" />
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-brand-100/60">{stat.label}</p>
            <p className="mt-1 text-base font-semibold text-white">{stat.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatusPanel;
