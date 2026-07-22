import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  // Helper to initialize GoogleGenAI safely
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // API Route: Generate Wallpapers
  app.post('/api/generate-wallpapers', async (req, res) => {
    try {
      const {
        vibe = 'rainy cyberpunk lo-fi',
        aspectRatio = '9:16',
        imageSize = '1K',
        stylePreset = '',
        colorMood = '',
        count = 4,
        referenceImage = null,
      } = req.body;

      if (!vibe || typeof vibe !== 'string') {
        return res.status(400).json({ error: 'Please provide a valid vibe description.' });
      }

      const ai = getGeminiClient();

      // Variation prompt enhancers for 4 distinct wallpaper options
      const variationModifiers = [
        'composition focus on central aesthetic depth, rich atmospheric lighting',
        'expansive wide perspective view, high contrast dramatic shadows and ambient glow',
        'subtle macro details, sleek cinematic framing, soft bokeh background',
        'stylized artistic interpretation, intense color vibrancy, ultra clean mobile layout',
      ];

      const wallpapers = [];
      let usedFallback = false;

      if (ai) {
        // Model selection: gemini-3.1-flash-image for high-quality wallpaper generation
        const modelName = 'gemini-3.1-flash-image';

        // Clean reference image base64 if present
        let cleanRefBase64: string | null = null;
        let mimeType = 'image/png';
        if (referenceImage && typeof referenceImage === 'string') {
          const match = referenceImage.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
          if (match) {
            mimeType = match[1];
            cleanRefBase64 = match[2];
          } else {
            cleanRefBase64 = referenceImage.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
          }
        }

        // Generate 'count' variations (default 4)
        const totalVariations = Math.min(Math.max(1, Number(count) || 4), 6);

        // Process generation in parallel or sequential batch
        const generatePromises = Array.from({ length: totalVariations }, async (_, idx) => {
          const mod = variationModifiers[idx % variationModifiers.length];
          const fullPrompt = [
            `Mobile phone wallpaper (aspect ratio 9:16), vertical layout.`,
            `Desired Vibe: "${vibe}".`,
            stylePreset ? `Art Style: ${stylePreset}.` : '',
            colorMood ? `Color Mood: ${colorMood}.` : '',
            `Variation style: ${mod}.`,
            `Ensure no phone UI elements, buttons, or text overlays are burned into the image. Keep it suitable as a clean phone wallpaper background.`
          ].filter(Boolean).join(' ');

          try {
            let contentsPayload: any;

            if (cleanRefBase64) {
              // Remix mode with reference image
              contentsPayload = {
                parts: [
                  {
                    inlineData: {
                      data: cleanRefBase64,
                      mimeType: mimeType,
                    },
                  },
                  {
                    text: `Using the provided image as a visual reference, create a new wallpaper variation with vibe: "${vibe}". ${mod}. Maintain 9:16 vertical phone wallpaper composition.`,
                  },
                ],
              };
            } else {
              contentsPayload = fullPrompt;
            }

            const response = await ai.models.generateContent({
              model: modelName,
              contents: contentsPayload,
              config: {
                imageConfig: {
                  aspectRatio: aspectRatio as any || '9:16',
                  imageSize: (['512px', '1K', '2K', '4K'].includes(imageSize) ? imageSize : '1K') as any,
                },
              },
            });

            // Parse response image
            const candidateParts = response.candidates?.[0]?.content?.parts || [];
            let generatedUrl: string | null = null;

            for (const part of candidateParts) {
              if (part.inlineData && part.inlineData.data) {
                const mime = part.inlineData.mimeType || 'image/png';
                generatedUrl = `data:${mime};base64,${part.inlineData.data}`;
                break;
              }
            }

            if (generatedUrl) {
              return {
                id: `wp_${Date.now()}_${idx}_${Math.random().toString(36).substring(2, 7)}`,
                url: generatedUrl,
                prompt: fullPrompt,
                vibe: vibe,
                aspectRatio: aspectRatio,
                imageSize: imageSize,
                createdAt: Date.now(),
                variationIndex: idx + 1,
                stylePreset,
                colorMood,
              };
            }
          } catch (genErr) {
            console.error(`Variation ${idx + 1} generation failed:`, genErr);
          }
          return null;
        });

        const results = await Promise.all(generatePromises);
        const validResults = results.filter(Boolean);

        if (validResults.length > 0) {
          wallpapers.push(...validResults);
        } else {
          usedFallback = true;
        }
      } else {
        usedFallback = true;
      }

      // If fallback needed or no API key available
      if (usedFallback || wallpapers.length === 0) {
        console.log('Generating procedural wallpaper fallback placeholders...');
        const fallbackWallpapers = createFallbackWallpapers(vibe, aspectRatio, imageSize, count);
        return res.json({
          wallpapers: fallbackWallpapers,
          vibe,
          usedFallback: true,
          message: !ai ? 'Generated procedural wallpapers (API key not configured in secrets).' : 'Generated procedural fallback wallpapers.'
        });
      }

      res.json({
        wallpapers,
        vibe,
        usedFallback: false,
      });
    } catch (error: any) {
      console.error('Server error generating wallpapers:', error);
      res.status(500).json({
        error: error?.message || 'Failed to generate wallpapers.',
      });
    }
  });

  // Vite development middleware or production static server
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VibePaper Server running at http://localhost:${PORT}`);
  });
}

// Procedural high-res SVG wallpaper generator fallback
function createFallbackWallpapers(vibe: string, aspectRatio: string, imageSize: string, count: number) {
  const seeds = [
    { bg1: '#0f172a', bg2: '#38bdf8', accent: '#ec4899', pattern: 'neon-city' },
    { bg1: '#18181b', bg2: '#a855f7', accent: '#3b82f6', pattern: 'aurora' },
    { bg1: '#022c22', bg2: '#10b981', accent: '#f59e0b', pattern: 'botanical' },
    { bg1: '#311042', bg2: '#f43f5e', accent: '#38bdf8', pattern: 'synthwave' },
  ];

  const total = Math.min(Math.max(1, count), 4);
  const items = [];

  for (let i = 0; i < total; i++) {
    const theme = seeds[i % seeds.length];
    const width = 1080;
    const height = 1920;

    const svgString = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        <defs>
          <linearGradient id="bg_${i}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.bg1}"/>
            <stop offset="50%" stop-color="${theme.bg2}"/>
            <stop offset="100%" stop-color="${theme.accent}"/>
          </linearGradient>
          <radialGradient id="glow_${i}" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="${theme.bg1}" stop-opacity="0"/>
          </radialGradient>
          <filter id="blur_${i}">
            <feGaussianBlur stdDeviation="60"/>
          </filter>
        </defs>

        <!-- Main Background -->
        <rect width="${width}" height="${height}" fill="url(#bg_${i})" />

        <!-- Atmospheric Glows -->
        <circle cx="${width * 0.5}" cy="${height * 0.35}" r="500" fill="url(#glow_${i})" filter="url(#blur_${i})" />
        <circle cx="${width * (0.2 + (i * 0.2))}" cy="${height * 0.7}" r="400" fill="${theme.bg2}" opacity="0.4" filter="url(#blur_${i})" />

        <!-- Aesthetic Vector Accents -->
        <g opacity="0.25">
          <circle cx="${width * 0.5}" cy="${height * 0.4}" r="280" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="10 15" />
          <circle cx="${width * 0.5}" cy="${height * 0.4}" r="340" fill="none" stroke="${theme.accent}" stroke-width="3" />
        </g>

        <!-- Subtle Vibe Watermark Title -->
        <text x="${width * 0.5}" y="${height * 0.88}" font-family="sans-serif" font-size="28" font-weight="600" fill="#ffffff" opacity="0.6" text-anchor="middle" letter-spacing="4">
          VIBEPAPER • VARIATION ${i + 1}
        </text>
        <text x="${width * 0.5}" y="${height * 0.91}" font-family="sans-serif" font-size="20" fill="#ffffff" opacity="0.4" text-anchor="middle" letter-spacing="2">
          ${vibe.toUpperCase().slice(0, 32)}
        </text>
      </svg>
    `;

    const encodedSvg = `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;

    items.push({
      id: `fallback_${Date.now()}_${i}`,
      url: encodedSvg,
      prompt: `Phone wallpaper concept: ${vibe} (Variation ${i + 1})`,
      vibe: vibe,
      aspectRatio: aspectRatio,
      imageSize: imageSize,
      createdAt: Date.now(),
      variationIndex: i + 1,
    });
  }

  return items;
}

startServer();