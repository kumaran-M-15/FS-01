import React from 'react';
import { Wallpaper } from '../types';
import { Download, RefreshCw, Bookmark, BookmarkCheck, Maximize2, Sparkles, Eye } from 'lucide-react';

interface WallpaperGridProps {
  wallpapers: Wallpaper[];
  isGenerating: boolean;
  onSelectWallpaper: (wp: Wallpaper) => void;
  onRemixWallpaper: (wp: Wallpaper) => void;
  onDownloadWallpaper: (wp: Wallpaper, e: React.MouseEvent) => void;
  onToggleSave: (wp: Wallpaper, e: React.MouseEvent) => void;
  isSaved: (id: string) => boolean;
  aspectRatio: string;
}

export const WallpaperGrid: React.FC<WallpaperGridProps> = ({
  wallpapers,
  isGenerating,
  onSelectWallpaper,
  onRemixWallpaper,
  onDownloadWallpaper,
  onToggleSave,
  isSaved,
  aspectRatio = '9:16',
}) => {
  // Aspect ratio class calculation
  const getAspectRatioClass = (ratio: string) => {
    switch (ratio) {
      case '9:16':
        return 'aspect-[9/16]';
      case '1:1':
        return 'aspect-square';
      case '16:9':
        return 'aspect-[16/9]';
      case '3:4':
        return 'aspect-[3/4]';
      case '4:3':
        return 'aspect-[4/3]';
      default:
        return 'aspect-[9/16]';
    }
  };

  const ratioClass = getAspectRatioClass(aspectRatio);

  if (isGenerating) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-sm font-semibold text-slate-200">
              Creating 4 Phone Wallpaper Variations...
            </span>
          </div>
          <span className="text-xs text-slate-400">9:16 HD • Gemini Engine</span>
        </div>

        {/* Skeleton Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`relative ${ratioClass} bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg animate-pulse flex flex-col justify-between p-4`}
            >
              <div className="w-16 h-5 rounded-md bg-slate-800" />
              <div className="space-y-2">
                <div className="w-full h-3 rounded bg-slate-800/80" />
                <div className="w-3/4 h-3 rounded bg-slate-800/60" />
                <div className="flex justify-between items-center pt-2">
                  <div className="w-8 h-8 rounded-full bg-slate-800" />
                  <div className="w-8 h-8 rounded-full bg-slate-800" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (wallpapers.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-fuchsia-400" />
          <h2 className="text-sm font-bold tracking-tight text-slate-100">
            Generated Wallpaper Batch (4 Variations)
          </h2>
        </div>
        <span className="text-xs text-slate-400 font-medium">
          Tap any wallpaper for full-screen lock screen preview
        </span>
      </div>

      {/* Grid of 4 variations */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {wallpapers.map((wp, index) => {
          const saved = isSaved(wp.id);

          return (
            <div
              key={wp.id}
              onClick={() => onSelectWallpaper(wp)}
              className={`group relative ${ratioClass} bg-slate-900 border border-slate-800/90 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20 hover:border-indigo-500/50 transition-all duration-300 cursor-pointer flex flex-col justify-between p-3`}
            >
              {/* Wallpaper Image */}
              <img
                src={wp.url}
                alt={wp.vibe}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/40 opacity-60 group-hover:opacity-80 transition-opacity" />

              {/* Top Badge: Variation Index */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider bg-slate-950/70 border border-slate-700/80 text-slate-200 backdrop-blur-md">
                  VAR #{index + 1}
                </span>

                {/* Quick Save Bookmark */}
                <button
                  onClick={(e) => onToggleSave(wp, e)}
                  className={`p-1.5 rounded-full backdrop-blur-md border transition-all ${
                    saved
                      ? 'bg-pink-500 border-pink-400 text-white shadow-md'
                      : 'bg-slate-950/60 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                  title={saved ? 'Remove from Saved' : 'Save to Favorites'}
                >
                  {saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Center Hover Action Prompt */}
              <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center my-auto">
                <span className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-indigo-400/50 text-indigo-200 text-xs font-semibold backdrop-blur-md flex items-center space-x-1.5 shadow-lg">
                  <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Full Screen</span>
                </span>
              </div>

              {/* Bottom Card Footer Actions */}
              <div className="relative z-10 space-y-2 pt-2 border-t border-slate-800/50 backdrop-blur-xs">
                <p className="text-[11px] text-slate-200 font-medium line-clamp-1 group-hover:line-clamp-2 transition-all">
                  {wp.vibe}
                </p>

                {/* Buttons */}
                <div className="flex items-center justify-between pt-1">
                  
                  {/* Remix Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemixWallpaper(wp);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-fuchsia-600/30 hover:bg-fuchsia-600/60 border border-fuchsia-500/50 text-fuchsia-200 text-[11px] font-semibold flex items-center space-x-1 transition-colors"
                    title="Remix wallpaper using this image as reference"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Remix</span>
                  </button>

                  {/* Download Button */}
                  <button
                    onClick={(e) => onDownloadWallpaper(wp, e)}
                    className="p-1.5 rounded-lg bg-slate-950/80 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white text-xs transition-colors flex items-center space-x-1"
                    title="Download Wallpaper"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
