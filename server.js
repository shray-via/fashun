import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

const trendLibrary = {
  sunny: [
    {
      title: 'Sunset Linen Set',
      vibe: 'Resort minimalism',
      description: 'Relaxed linen shirt with matching wide-leg trousers and sculptural sandals for polished warm-weather dressing.',
      pieces: ['linen overshirt', 'wide-leg trousers', 'leather sandals', 'oversized sunglasses'],
      palette: ['bone', 'apricot', 'espresso'],
      occasion: 'City exploring',
      trendSignal: 'Quiet luxury neutrals are dominating spring street style.'
    },
    {
      title: 'Sporty Pop Layers',
      vibe: 'Athleisure remix',
      description: 'Boxy tank, pleated skort, retro sneakers, and a lightweight zip jacket for an active but editorial silhouette.',
      pieces: ['ribbed tank', 'pleated skort', 'retro sneakers', 'track jacket'],
      palette: ['butter yellow', 'white', 'cobalt'],
      occasion: 'Weekend brunch',
      trendSignal: 'Tennis-core and dopamine brights keep showing up in trend roundups.'
    },
    {
      title: 'Sheer Heatwave Edit',
      vibe: 'Modern romantic',
      description: 'A sheer knit over a tonal bralette with long shorts and mesh flats balances airflow with runway-inspired texture.',
      pieces: ['sheer knit top', 'bralette', 'tailored long shorts', 'mesh flats'],
      palette: ['rose smoke', 'sand', 'black'],
      occasion: 'Rooftop evening',
      trendSignal: 'Transparent layers and longer shorts are trending across fashion week coverage.'
    }
  ],
  rainy: [
    {
      title: 'Glossy Trench Formula',
      vibe: 'Utility chic',
      description: 'Water-resistant trench, slim knit, barrel jeans, and lug loafers create a practical silhouette with fashion-week energy.',
      pieces: ['coated trench', 'fine-gauge knit', 'barrel jeans', 'lug loafers'],
      palette: ['olive', 'stone', 'oxblood'],
      occasion: 'Commute to dinner',
      trendSignal: 'Barn jackets, coated outerwear, and barrel denim are strong current trend signals.'
    },
    {
      title: 'Monochrome Storm Set',
      vibe: 'Clean city uniform',
      description: 'A tonal hoodie under a cropped rain shell with column skirt and tall boots keeps you dry without losing shape.',
      pieces: ['cropped rain shell', 'hoodie', 'column skirt', 'tall boots'],
      palette: ['charcoal', 'slate', 'silver'],
      occasion: 'Gallery hopping',
      trendSignal: 'Technical outerwear mixed with sleek tailoring is trending in urban style edits.'
    },
    {
      title: 'Checked Layer Play',
      vibe: 'Preppy revival',
      description: 'Plaid overshirt, tee, relaxed trousers, and weatherproof sneakers make rainy days feel intentional.',
      pieces: ['plaid overshirt', 'heavy tee', 'relaxed trousers', 'weatherproof sneakers'],
      palette: ['navy', 'cream', 'forest'],
      occasion: 'Casual office',
      trendSignal: 'Preppy checks and relaxed tailoring continue to trend in transitional weather.'
    }
  ],
  cold: [
    {
      title: 'Layered Wool Statement',
      vibe: 'Elevated cocooning',
      description: 'Long wool coat over a turtleneck, scarf, and tailored trousers for a sharp cold-weather profile.',
      pieces: ['maxi wool coat', 'turtleneck', 'tailored trousers', 'scarf'],
      palette: ['camel', 'cream', 'chocolate'],
      occasion: 'Workday polish',
      trendSignal: 'Rich neutrals and enveloping outerwear remain key winter trend markers.'
    },
    {
      title: 'Après Street Mix',
      vibe: 'Luxury alpine',
      description: 'Puffer vest layered over a knit dress or thermal base with chunky boots and a beanie.',
      pieces: ['puffer vest', 'chunky knit', 'thermal leggings', 'chunky boots'],
      palette: ['ice blue', 'graphite', 'cream'],
      occasion: 'Coffee run',
      trendSignal: 'Après-ski references and tactile knits are still trending in cold climates.'
    },
    {
      title: 'Leather & Knit Contrast',
      vibe: 'Downtown edge',
      description: 'Leather bomber, soft knit, straight denim, and square-toe boots add structure without sacrificing warmth.',
      pieces: ['leather bomber', 'cashmere knit', 'straight denim', 'square-toe boots'],
      palette: ['black', 'heather gray', 'burgundy'],
      occasion: 'Night out',
      trendSignal: 'Leather outerwear and refined basics are a recurring trend in current style reports.'
    }
  ],
  mild: [
    {
      title: 'Soft Tailoring Combo',
      vibe: 'Office-to-evening ease',
      description: 'Relaxed blazer, fitted tee, fluid trousers, and loafers create a versatile silhouette for mild days.',
      pieces: ['relaxed blazer', 'fitted tee', 'fluid trousers', 'loafers'],
      palette: ['taupe', 'ivory', 'ink'],
      occasion: 'Meetings and dinner',
      trendSignal: 'Soft tailoring and fluid suiting are major trend drivers right now.'
    },
    {
      title: 'Denim Refresh',
      vibe: 'Off-duty cool',
      description: 'Denim shirt, tank, midi skirt, and ballet sneakers blend classic staples with current proportions.',
      pieces: ['denim shirt', 'tank top', 'midi skirt', 'ballet sneakers'],
      palette: ['light wash', 'white', 'cherry red'],
      occasion: 'Day date',
      trendSignal: 'Denim-on-denim and red accessories are trending across social style feeds.'
    },
    {
      title: 'Textured Neutral Stack',
      vibe: 'Minimal luxe',
      description: 'Fine cardigan, draped tee, pleated pants, and suede sneakers keep things comfortable and directional.',
      pieces: ['fine cardigan', 'draped tee', 'pleated pants', 'suede sneakers'],
      palette: ['oat', 'sage', 'mocha'],
      occasion: 'Travel day',
      trendSignal: 'Texture-rich neutrals and easy layers are trending for transitional dressing.'
    }
  ]
};

function classifyWeather(temp, condition) {
  const normalized = condition.toLowerCase();
  if (normalized.includes('rain') || normalized.includes('drizzle') || normalized.includes('storm')) return 'rainy';
  if (temp <= 45) return 'cold';
  if (temp >= 78 || normalized.includes('sun') || normalized.includes('clear')) return 'sunny';
  return 'mild';
}

async function seedData() {
  try {
    const count = await prisma.trendSnapshot.count();
    if (count > 0) return;

    const snapshot = await prisma.trendSnapshot.create({
      data: {
        city: 'New York',
        region: 'NY',
        country: 'USA',
        weather: 'Partly cloudy',
        temperature: 63,
        summary: 'A seeded snapshot to demonstrate weather-aware trend recommendations.',
        looks: {
          create: trendLibrary.mild,
        },
      },
    });

    console.log(`Seeded initial snapshot ${snapshot.id}`);
  } catch (error) {
    console.error('Seed skipped:', error.message);
  }
}

await seedData();

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/trends', async (req, res) => {
  try {
    const snapshots = await prisma.trendSnapshot.findMany({
      include: { looks: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
    });
    res.json(snapshots);
  } catch (error) {
    console.error('GET /api/trends failed:', error.message);
    res.status(500).json({ error: 'Failed to fetch trend snapshots' });
  }
});

app.post('/api/trends/search', async (req, res) => {
  try {
    const { city, region, country, weather, temperature } = req.body;

    if (!city || !country || !weather || typeof temperature !== 'number') {
      return res.status(400).json({ error: 'city, country, weather, and numeric temperature are required' });
    }

    const bucket = classifyWeather(temperature, weather);
    const looks = trendLibrary[bucket];
    const summary = `Trending looks for ${city} right now lean ${bucket === 'sunny' ? 'light and breathable' : bucket === 'rainy' ? 'layered and weatherproof' : bucket === 'cold' ? 'warm and textured' : 'versatile and polished'} because it is ${temperature}°F with ${weather.toLowerCase()}.`;

    const snapshot = await prisma.trendSnapshot.create({
      data: {
        city,
        region,
        country,
        weather,
        temperature,
        summary,
        looks: {
          create: looks,
        },
      },
      include: { looks: true },
    });

    res.status(201).json(snapshot);
  } catch (error) {
    console.error('POST /api/trends/search failed:', error.message);
    res.status(500).json({ error: 'Failed to generate trend snapshot' });
  }
});

const server = app.listen(process.env.PORT || 3001, () => {
  console.log(`Server listening on ${process.env.PORT || 3001}`);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  server.close();
});
