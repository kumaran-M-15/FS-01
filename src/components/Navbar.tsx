import React from 'react';
import { Smartphone, Sparkles, Heart, SlidersHorizontal, Image as ImageIcon } from 'lucide-react';

interface NavbarProps {
  savedCount: number;
  onOpenFavorites: () => void;
  showSettings: boolean;
  onToggleSettings: () => void;
  onNewBatch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  savedCount,
  onOpenFavorites,
  showSettings,
  onToggleSettings,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand logo & tagline */}
        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-600 via-indigo-600 to-cyan-500 p-[1px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                VibePaper
              </h1>
              <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 flex items-center space-x-1">
                <Sparkles className="w-2.5 h-2.5 inline mr-0.5" /> AI 9:16
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              Phone Wallpaper Generator & Remix Studio
            </p>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center space-x-2">
          
          {/* Settings Toggle */}
          <button
            onClick={onToggleSettings}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1.5 border transition-all ${
              showSettings
                ? 'bg-indigo-600/30 border-indigo-500/50 text-indigo-200 shadow-sm shadow-indigo-500/20'
                : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
            title="Custom Aspect Ratio & Resolution Settings"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Settings</span>
          </button>

          {/* Favorites Drawer Toggle */}
          <button
            onClick={onOpenFavorites}
            className="relative px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900/80 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white transition-all flex items-center space-x-1.5"
            title="View Saved Wallpapers"
          >
            <Heart className="w-3.5 h-3.5 text-pink-400" />
            <span className="hidden sm:inline">Saved</span>
            {savedCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-pink-500 text-white">
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
