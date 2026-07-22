import React from 'react';
import { Wallpaper } from '../types';
import { X, Trash2, Download, Maximize2, Heart, Sparkles } from 'lucide-react';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedWallpapers: Wallpaper[];
  onSelectWallpaper: (wp: Wallpaper) => void;
  onRemoveFavorite: (id: string, e: React.MouseEvent) => void;
  onDownloadWallpaper: (wp: Wallpaper, e: React.MouseEvent) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  savedWallpapers,
  onSelectWallpaper,
  onRemoveFavorite,
  onDownloadWallpaper,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Backdrop click close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Saved Wallpapers</h2>
              <p className="text-xs text-slate-400 font-medium">
                {savedWallpapers.length} {savedWallpapers.length === 1 ? 'wallpaper' : 'wallpapers'} in your collection
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list / grid */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {savedWallpapers.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-3">
              <div className="p-4 rounded-full bg-slate-800/50 border border-slate-700/50">
                <Heart className="w-8 h-8 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-300">No saved wallpapers yet</p>
                <p className="text-xs text-slate-500 max-w-xs mt-1">
                  Tap the heart icon on any generated wallpaper to save it to your personal collection.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {savedWallpapers.map((wp) => (
                <div
                  key={wp.id}
                  onClick={() => {
                    onSelectWallpaper(wp);
                    onClose();
                  }}
                  className="group relative aspect-[9/16] bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-lg hover:border-pink-500/50 transition-all cursor-pointer flex flex-col justify-between p-2"
                >
                  <img
                    src={wp.url}
                    alt={wp.vibe}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40 opacity-70 group-hover:opacity-90 transition-opacity" />

                  {/* Top Delete Button */}
                  <div className="relative z-10 flex justify-end">
                    <button
                      onClick={(e) => onRemoveFavorite(wp.id, e)}
                      className="p-1.5 rounded-full bg-slate-950/80 border border-slate-700 text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                      title="Remove from Saved"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Bottom details */}
                  <div className="relative z-10 space-y-1">
                    <p className="text-[10px] text-slate-200 line-clamp-1 font-medium">
                      {wp.vibe}
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-white/10">
                      <span className="text-[9px] text-slate-400">9:16</span>
                      <button
                        onClick={(e) => onDownloadWallpaper(wp, e)}
                        className="p-1 rounded bg-slate-900/90 text-cyan-400 hover:text-cyan-300"
                        title="Download"
                      >
                        <Download className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500">
          Saved locally in your browser storage
        </div>

      </div>
    </div>
  );
};
