import React, { useState } from 'react';
import { VIBE_PRESETS } from '../data/vibePresets';
import { VibePreset } from '../types';
import { CloudRain, Sparkles, Sun, Leaf, Flame, Building2, Wind, Layers, Shield, Waves } from 'lucide-react';

interface VibePresetsProps {
  onSelectPreset: (vibeText: string) => void;
  activeVibe: string;
}

const ICON_MAP: Record<string, React.ElementType> = {
  CloudRain,
  Sparkles,
  Sun,
  Leaf,
  Flame,
  Building2,
  Wind,
  Layers,
  Shield,
  Waves,
};

export const VibePresets: React.FC<VibePresetsProps> = ({ onSelectPreset, activeVibe }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Popular', 'Sci-Fi & Cyber', 'Nature & Space', 'Abstract & Art', 'Minimalist'];

  const filteredPresets = selectedCategory === 'All'
    ? VIBE_PRESETS
    : VIBE_PRESETS.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-3">
      {/* Category Pills */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
              selectedCategory === cat
                ? 'bg-slate-200 text-slate-950 font-semibold shadow-sm'
                : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800/80 hover:bg-slate-800/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Vibe Chips Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        {filteredPresets.map((preset: VibePreset) => {
          const IconComponent = ICON_MAP[preset.iconName] || Sparkles;
          const isActive = activeVibe.toLowerCase().includes(preset.label.toLowerCase());

          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset.vibe)}
              className={`group relative p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between overflow-hidden ${
                isActive
                  ? 'bg-gradient-to-br from-indigo-950/80 to-slate-900 border-indigo-500/80 shadow-md shadow-indigo-500/10 ring-1 ring-indigo-500/50'
                  : 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700'
              }`}
            >
              {/* Background gradient accent */}
              <div className={`absolute top-0 right-0 w-12 h-12 rounded-bl-full bg-gradient-to-br ${preset.color} opacity-10 group-hover:opacity-25 transition-opacity`} />

              <div className="flex items-center space-x-2 mb-1 z-10">
                <div className={`p-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-200 group-hover:scale-105 transition-transform`}>
                  <IconComponent className="w-3.5 h-3.5 text-indigo-400" />
                </div>
                <span className="text-xs font-semibold text-slate-200 truncate group-hover:text-white transition-colors">
                  {preset.label}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 line-clamp-1 font-normal opacity-80 group-hover:opacity-100 z-10">
                {preset.vibe.split(',')[0]}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
