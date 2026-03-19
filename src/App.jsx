import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, LoaderCircle, MapPin, Search, Sparkles, Thermometer, Wind } from 'lucide-react';
import HeroSection from './components/HeroSection';
import SearchPanel from './components/SearchPanel';
import TrendCard from './components/TrendCard';
import SnapshotStrip from './components/SnapshotStrip';
import StatusPanel from './components/StatusPanel';

const weatherCodeMap = {
  0: 'Clear sky',
  1: 'Mostly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Dense drizzle',
  61: 'Rain',
  63: 'Rain showers',
  65: 'Heavy rain',
  71: 'Snow',
  80: 'Rain showers',
  95: 'Thunderstorm'
};

function App() {
  const [query, setQuery] = useState('');
  const [locationLabel, setLocationLabel] = useState('Use my location or search a city');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [snapshot, setSnapshot] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/trends').then((response) => {
      setHistory(response.data);
      if (response.data[0]) {
        setSnapshot(response.data[0]);
        setLocationLabel(`${response.data[0].city}, ${response.data[0].country}`);
        setCurrentWeather({
          temperature: response.data[0].temperature,
          weather: response.data[0].weather,
        });
      }
    }).catch(() => {
      setError('Could not load saved trend snapshots.');
    });
  }, []);

  const stats = useMemo(() => {
    if (!snapshot) return [];
    return [
      { icon: Thermometer, label: 'Temperature', value: `${snapshot.temperature}°F` },
      { icon: Wind, label: 'Weather', value: snapshot.weather },
      { icon: Sparkles, label: 'Trend mood', value: snapshot.looks?.[0]?.vibe || 'Fresh picks' },
    ];
  }, [snapshot]);

  const fetchTrendSnapshot = async ({ city, region, country, latitude, longitude }) => {
    setLoading(true);
    setError('');
    try {
      const weatherResponse = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude,
          longitude,
          current: 'temperature_2m,weather_code',
          temperature_unit: 'fahrenheit',
        },
      });

      const temperature = Math.round(weatherResponse.data.current.temperature_2m);
      const weather = weatherCodeMap[weatherResponse.data.current.weather_code] || 'Seasonal conditions';

      const trendResponse = await axios.post('/api/trends/search', {
        city,
        region,
        country,
        weather,
        temperature,
      });

      setSnapshot(trendResponse.data);
      setCurrentWeather({ temperature, weather });
      setLocationLabel(`${city}${region ? `, ${region}` : ''}, ${country}`);
      setHistory((prev) => [trendResponse.data, ...prev].slice(0, 6));
    } catch (requestError) {
      setError('Unable to generate a trend forecast right now. Try another city in a moment.');
    } finally {
      setLoading(false);
      setLocating(false);
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    try {
      const geoResponse = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
        params: {
          name: query,
          count: 1,
          language: 'en',
          format: 'json',
        },
      });

      const result = geoResponse.data.results?.[0];
      if (!result) {
        throw new Error('No location found');
      }

      await fetchTrendSnapshot({
        city: result.name,
        region: result.admin1,
        country: result.country,
        latitude: result.latitude,
        longitude: result.longitude,
      });
    } catch (searchError) {
      setLoading(false);
      setError('We could not find that city. Try a major city or include the state/country.');
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported in this browser.');
      return;
    }

    setLocating(true);
    setError('');
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const reverseResponse = await axios.get('https://geocoding-api.open-meteo.com/v1/reverse', {
          params: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            language: 'en',
            format: 'json',
          },
        });

        const result = reverseResponse.data.results?.[0];
        await fetchTrendSnapshot({
          city: result?.name || 'Your area',
          region: result?.admin1 || '',
          country: result?.country || 'Local',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      } catch (locationError) {
        setLocating(false);
        setLoading(false);
        setError('We found your location, but could not build the trend forecast.');
      }
    }, () => {
      setLocating(false);
      setError('Location access was denied. Search for a city instead.');
    });
  };

  return (
    <main className="min-h-screen bg-aurora">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-5 lg:px-8">
        <HeroSection />

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <SearchPanel
              query={query}
              setQuery={setQuery}
              onSubmit={handleSearch}
              onUseLocation={handleUseLocation}
              loading={loading}
              locating={locating}
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.05 }}>
            <StatusPanel
              title={locationLabel}
              subtitle={snapshot?.summary || 'Search a city to get a weather-aware trend forecast.'}
              stats={stats}
              currentWeather={currentWeather}
            />
          </motion.div>
        </section>

        {error && (
          <div className="mt-4 rounded-2xl border border-red-300/20 bg-red-500/10 px-4 py-3 text-base text-red-100">
            {error}
          </div>
        )}

        <section className="mt-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-full bg-white/10 p-2">
              <Compass className="h-5 w-5 text-accent-300" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-100/70">Trending now</p>
              <h2 className="text-2xl font-bold tracking-tight text-white">Outfits tuned to your weather</h2>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-[240px] items-center justify-center rounded-[28px] bg-white/10 backdrop-blur-xl">
                <div className="flex flex-col items-center gap-3 text-center text-brand-50">
                  <LoaderCircle className="h-10 w-10 animate-spin text-accent-300" />
                  <p className="text-base">Scanning the weather and styling the latest trend mix…</p>
                </div>
              </motion.div>
            ) : snapshot ? (
              <motion.div key={snapshot.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {snapshot.looks?.map((look, index) => (
                  <TrendCard key={look.id} look={look} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-[28px] bg-white/10 p-6 text-brand-50 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <Search className="h-6 w-6 text-accent-300" />
                  <p className="text-base">Search for a city or use your location to see live outfit ideas.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <section className="mt-8 pb-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-full bg-white/10 p-2">
              <MapPin className="h-5 w-5 text-brand-300" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-100/70">Recent snapshots</p>
              <h2 className="text-2xl font-bold tracking-tight text-white">Style forecasts you can revisit</h2>
            </div>
          </div>
          <SnapshotStrip history={history} onSelect={setSnapshot} />
        </section>
      </div>
    </main>
  );
}

export default App;
