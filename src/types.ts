export interface Wallpaper {
  id: string;
  url: string;
  prompt: string;
  vibe: string;
  aspectRatio: string;
  imageSize: string;
  createdAt: number;
  variationIndex: number;
  remixReferenceId?: string;
  stylePreset?: string;
  colorMood?: string;
}

export interface VibePreset {
  id: string;
  label: string;
  vibe: string;
  category: 'Popular' | 'Sci-Fi & Cyber' | 'Nature & Space' | 'Abstract & Art' | 'Minimalist';
  iconName: string;
  color: string;
}

export interface GenerateWallpaperRequest {
  vibe: string;
  aspectRatio?: string;
  imageSize?: string;
  stylePreset?: string;
  colorMood?: string;
  count?: number;
  referenceImage?: string | null;
  referenceWallpaperId?: string;
}

export interface GenerateWallpaperResponse {
  wallpapers: Wallpaper[];
  vibe: string;
  error?: string;
  usedFallback?: boolean;
}
