import { format } from 'date-fns';
import clsx from 'clsx';

function SnapshotStrip({ history, onSelect }) {
  if (!history.length) {
    return (
      <div className="rounded-[28px] bg-white/10 p-5 text-base text-brand-50/75 backdrop-blur-xl">
        Your recent style forecasts will appear here.
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {history.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item)}
          className={clsx(
            'min-h-[120px] rounded-[24px] border border-white/10 bg-white/10 p-4 text-left backdrop-blur-xl transition-all hover:-translate-y-1 hover:bg-white/15',
            index === 0 && 'ring-1 ring-brand-300/40'
          )}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-brand-100/60">{format(new Date(item.createdAt), 'MMM d, h:mm a')}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{item.city}, {item.country}</h3>
          <p className="mt-2 text-base text-brand-50/75">{item.temperature}°F · {item.weather}</p>
          <p className="mt-3 line-clamp-2 text-sm text-brand-50/65">{item.summary}</p>
        </button>
      ))}
    </div>
  );
}

export default SnapshotStrip;
