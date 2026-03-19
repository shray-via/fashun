import clsx from 'clsx';
import { LoaderCircle, LocateFixed, Search } from 'lucide-react';

function SearchPanel({ query, setQuery, onSubmit, onUseLocation, loading, locating }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-black/20 p-5 backdrop-blur-xl sm:p-6">
      <p className="text-sm uppercase tracking-[0.3em] text-brand-100/70">Search trends</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">Find what’s trending where you are</h2>
      <p className="mt-2 text-base leading-relaxed text-brand-50/75">
        We combine live weather with a curated trend engine to suggest outfits that feel current and wearable.
      </p>

      <form onSubmit={onSubmit} className="mt-5 space-y-4">
        <label htmlFor="city-search" className="block text-base font-medium text-brand-50">
          City or destination
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-100/60" />
            <input
              id="city-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Los Angeles, Tokyo, Copenhagen..."
              className="min-h-[52px] w-full rounded-2xl border border-white/10 bg-white/10 pl-12 pr-4 text-base text-white placeholder:text-brand-100/50 focus:border-accent-300 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={clsx(
              'min-h-[52px] min-w-[120px] rounded-2xl px-6 py-3 text-base font-semibold text-white transition-all',
              loading ? 'bg-brand-500/50' : 'bg-brand-500 hover:-translate-y-0.5 hover:bg-brand-600 active:scale-[0.98]'
            )}
          >
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
      </form>

      <button
        type="button"
        onClick={onUseLocation}
        disabled={locating || loading}
        className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-base font-medium text-brand-50 transition-all hover:bg-white/15 active:scale-[0.99]"
      >
        {locating ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <LocateFixed className="h-5 w-5 text-accent-300" />}
        {locating ? 'Locating you…' : 'Use my current location'}
      </button>
    </section>
  );
}

export default SearchPanel;
