import React from 'react';
import { Wallpaper } from '../types';
import { RefreshCw, X, Sparkles } from 'lucide-react';

interface RemixBannerProps {
  referenceWallpaper: Wallpaper;
  onClearRemix: () => void;
}

export const RemixBanner: React.FC<RemixBannerProps> = ({ referenceWallpaper, onClearRemix }) => {
  return (
    <div className="relative bg-gradient-to-r from-fuchsia-950/80 via-indigo-950/80 to-slate-900 border border-fuchsia-500/40 rounded-2xl p-3 shadow-lg shadow-fuchsia-950/30 backdrop-blur-md flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="flex items-center space-x-3">
        {/* Thumbnail Preview */}
        <div className="relative w-12 h-16 rounded-lg overflow-hidden border border-fuchsia-400/50 shadow-md shrink-0">
          <img
            src={referenceWallpaper.url}
            alt="Remix Reference"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
          <span className="absolute bottom-0.5 right-0.5 text-[9px] font-bold px-1 bg-fuchsia-600 text-white rounded">
            Ref
          </span>
        </div>

        {/* Info */}
        <div className="space-y-0.5">
          <div className="flex items-center space-x-1.5">
            <span className="p-1 rounded-md bg-fuchsia-500/20 text-fuchsia-300">
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            </span>
            <span className="text-xs font-bold text-fuchsia-200">
              Remixing Wallpaper Variation #{referenceWallpaper.variationIndex}
            </span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Reference Active
            </span>
          </div>
          <p className="text-xs text-slate-300 line-clamp-1 font-medium">
            "{referenceWallpaper.vibe}"
          </p>
          <p className="text-[11px] text-fuchsia-300/80 font-normal flex items-center">
            <Sparkles className="w-3 h-3 inline mr-1 text-fuchsia-400" />
            Describe what modifications or details to add/change in the prompt below.
          </p>
        </div>
      </div>

      {/* Clear Remix Button */}
      <button
        onClick={onClearRemix}
        className="p-1.5 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-2"
        title="Cancel Remixing Mode"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
