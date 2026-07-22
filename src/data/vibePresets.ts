import { VibePreset } from '../types';

export const VIBE_PRESETS: VibePreset[] = [
  {
    id: 'rainy-cyberpunk',
    label: 'Rainy Cyberpunk',
    vibe: 'rainy cyberpunk lo-fi city street at night, glowing neon signs in magenta and cyan, wet reflection puddles, high detailed vertical phone wallpaper',
    category: 'Sci-Fi & Cyber',
    iconName: 'CloudRain',
    color: 'from-fuchsia-600 to-cyan-500',
  },
  {
    id: 'deep-space-aurora',
    label: 'Cosmic Aurora',
    vibe: 'deep space nebula with emerald and purple aurora borealis, distant twinkling stars, silhouetted mountain range, ethereal cinematic vertical composition',
    category: 'Nature & Space',
    iconName: 'Sparkles',
    color: 'from-emerald-500 to-indigo-600',
  },
  {
    id: 'vaporwave-sunset',
    label: 'Vaporwave Sunset',
    vibe: '80s retro synthwave wireframe grid horizon with giant setting sun, neon palm trees, purple pink pastel gradient sky, dreamlike aesthetic wallpaper',
    category: 'Popular',
    iconName: 'Sun',
    color: 'from-purple-600 to-pink-500',
  },
  {
    id: 'pastel-botanical',
    label: 'Pastel Botanical',
    vibe: 'minimalist soft pastel greenhouse, lush monstera leaves with soft golden light rays, cream and sage green tones, elegant aesthetic background',
    category: 'Minimalist',
    iconName: 'Leaf',
    color: 'from-emerald-400 to-teal-600',
  },
  {
    id: 'liquid-gold-abstract',
    label: 'Liquid Obsidian',
    vibe: 'abstract 3D liquid metal chrome with swirling veins of glowing gold and deep obsidian black, fluid motion luxury 9:16 background',
    category: 'Abstract & Art',
    iconName: 'Flame',
    color: 'from-amber-500 to-slate-900',
  },
  {
    id: 'neo-tokyo-alley',
    label: 'Neo Tokyo Alley',
    vibe: 'cozy narrow alleyway in Tokyo at midnight, warm glowing paper lanterns, soft rain falling, anime studio aesthetic, hyperdetailed wallpaper',
    category: 'Sci-Fi & Cyber',
    iconName: 'Building2',
    color: 'from-rose-500 to-amber-600',
  },
  {
    id: 'ghibli-meadow',
    label: 'Ghibli Meadow',
    vibe: 'Studio Ghibli style sunlit summer meadow with fluffy white cumulus clouds, vibrant blue sky, gentle breeze waving green grass, anime art style',
    category: 'Popular',
    iconName: 'Wind',
    color: 'from-sky-400 to-emerald-400',
  },
  {
    id: 'minimalist-geometry',
    label: 'Architectural Shadow',
    vibe: 'minimalist modern architecture, clean pastel arches with warm sunlight and crisp geometric shadows, elegant beige and dusty orange tones',
    category: 'Minimalist',
    iconName: 'Layers',
    color: 'from-orange-400 to-stone-600',
  },
  {
    id: 'glassmorphism-aurora',
    label: 'Frosted Glass Wave',
    vibe: 'translucent frosted glass 3D geometric shapes, soft gradient illumination of violet, teal, and electric blue, sleek iOS wallpaper aesthetic',
    category: 'Abstract & Art',
    iconName: 'Shield',
    color: 'from-blue-500 to-purple-600',
  },
  {
    id: 'japanese-great-wave',
    label: 'Ukiyo-e Cosmic Wave',
    vibe: 'traditional Japanese woodblock print wave infused with glowing starlight galaxies, Mount Fuji silhouette in indigo background, gold foil accents',
    category: 'Abstract & Art',
    iconName: 'Waves',
    color: 'from-blue-700 to-amber-400',
  }
];

export const ART_STYLES = [
  { id: 'all', label: 'Default / Auto', promptSuffix: '' },
  { id: 'photorealistic', label: 'Photorealistic', promptSuffix: ', photorealistic 8k photo, sharp focus, cinematic lighting' },
  { id: 'anime', label: 'Anime / Illustration', promptSuffix: ', vibrant anime illustration style, highly detailed digital art, clean linework' },
  { id: '3d-render', label: '3D Octane Render', promptSuffix: ', 3D Octane render, smooth materials, studio volumetric lighting, raytracing' },
  { id: 'minimalist', label: 'Minimalist Vector', promptSuffix: ', clean minimalist vector art, flat colors, negative space, elegant layout' },
  { id: 'cyberpunk', label: 'Neon Cyberpunk', promptSuffix: ', neon cyberpunk aesthetic, dark contrast, glowing neon accents, futuristic' },
  { id: 'watercolor', label: 'Dreamy Watercolor', promptSuffix: ', soft watercolor painting, bleeding colors, artistic paper texture' },
  { id: 'oil-painting', label: 'Impressionist Oil', promptSuffix: ', expressive oil painting texture, rich brushstrokes, vivid color palette' }
];

export const COLOR_MOODS = [
  { id: 'any', label: 'Any Palette' },
  { id: 'neon', label: 'Neon & Cyber (Cyan/Magenta)' },
  { id: 'sunset', label: 'Warm Sunset (Orange/Violet)' },
  { id: 'pastel', label: 'Pastel Dream (Soft Pink/Mint)' },
  { id: 'dark', label: 'Dark OLED (Deep Black/Gold)' },
  { id: 'nature', label: 'Forest & Earth (Emerald/Sage)' },
  { id: 'ocean', label: 'Deep Ocean (Indigo/Navy)' }
];
