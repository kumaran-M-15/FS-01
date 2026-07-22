import React from 'react';
import { ART_STYLES, COLOR_MOODS } from '../data/vibePresets';
import { Smartphone, Monitor, Square, Layers, Sparkles, Palette, Zap } from 'lucide-react';

interface SettingsBarProps {
  aspectRatio: string;
  setAspectRatio: (val: string) => void;
  imageSize: string;
  setImageSize: (val: string) => void;
  stylePreset: string;
  setStylePreset: (val: string) => void;
  colorMood: string;
  setColorMood: (val: string) => void;
}

export const SettingsBar: React.FC<SettingsBarProps> = ({
  aspectRatio,
  setAspectRatio,
  imageSize,
  setImageSize,
  stylePreset,
  setStylePreset,
  colorMood,
  setColorMood,
}) => {
  const aspectRatios = [
    { value: '9:16', label: '9:16 Phone', icon: Smartphone, desc: 'Mobile Wallpaper' },
    { value: '1:1', label: '1:1 Square', icon: Square, desc: 'Social / Avatar' },
    { value: '16:9', label: '16:9 Wide', icon: Monitor, desc: 'Desktop / Banner' },
    { value: '3:4', label: '3:4 Tablet', icon: Layers, desc: 'Portrait Tablet' },
    { value: '4:3', label: '4:3 Classic', icon: Layers, desc: 'Standard Screen' },
  ];

  const imageSizes = [
    { value: '1K', label: '1K Standard', badge: 'Fast' },
    { value: '2K', label: '2K Ultra HD', badge: 'Crisp' },
    { value: '4K', label: '4K Max Detail', badge: 'Pro' },
    { value: '512px', label: '512px Draft', badge: 'Instant' },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-4 shadow-xl backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Aspect Ratio Selector */}
        <div>
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5 mb-2">
            <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
            <span>Aspect Ratio</span>
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {aspectRatios.map((item) => {
              const IconComp = item.icon;
              const isSelected = aspectRatio === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => setAspectRatio(item.value)}
                  className={`p-2 rounded-xl text-center border transition-all flex flex-col items-center justify-center ${
                    isSelected
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-200 shadow-sm font-semibold'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <IconComp className="w-4 h-4 mb-1" />
                  <span className="text-[11px] font-medium leading-none">{item.value}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quality / Image Size Selector */}
        <div>
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5 mb-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Image Size & Quality</span>
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {imageSizes.map((item) => {
              const isSelected = imageSize === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => setImageSize(item.value)}
                  className={`p-2 rounded-xl text-center border transition-all flex flex-col items-center justify-center relative ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-500 text-amber-200 font-semibold'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <span className="text-xs font-bold">{item.value}</span>
                  <span className="text-[10px] text-slate-400 font-normal">{item.badge}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Art Style Preset */}
        <div>
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            <span>Art Style Preset</span>
          </label>
          <select
            value={stylePreset}
            onChange={(e) => setStylePreset(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-medium focus:outline-none focus:border-fuchsia-500/80"
          >
            {ART_STYLES.map((style) => (
              <option key={style.id} value={style.promptSuffix}>
                {style.label}
              </option>
            ))}
          </select>
        </div>

        {/* Color Mood */}
        <div>
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5 mb-2">
            <Palette className="w-3.5 h-3.5 text-emerald-400" />
            <span>Color Palette Mood</span>
          </label>
          <select
            value={colorMood}
            onChange={(e) => setColorMood(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-medium focus:outline-none focus:border-emerald-500/80"
          >
            {COLOR_MOODS.map((mood) => (
              <option key={mood.id} value={mood.label === 'Any Palette' ? '' : mood.label}>
                {mood.label}
              </option>
            ))}
          </select>
        </div>

      </div>
    </div>
  );
};
