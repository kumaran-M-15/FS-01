import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { VibePresets } from './components/VibePresets';
import { SettingsBar } from './components/SettingsBar';
import { RemixBanner } from './components/RemixBanner';
import { WallpaperGrid } from './components/WallpaperGrid';
import { FullViewModal } from './components/FullViewModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { Wallpaper, GenerateWallpaperResponse } from './types';
import { Sparkles, RefreshCw, Wand2, Smartphone, AlertCircle } from 'lucide-react';

export default function App() {
  // Input State
  const [vibeInput, setVibeInput] = useState<string>('rainy cyberpunk lo-fi city street');
  const [aspectRatio, setAspectRatio] = useState<string>('9:16');
  const [imageSize, setImageSize] = useState<string>('1K');
  const [stylePreset, setStylePreset] = useState<string>('');
  const [colorMood, setColorMood] = useState<string>('');

  // Generation & Remix State
  const [currentBatch, setCurrentBatch] = useState<Wallpaper[]>([]);
  const [referenceWallpaper, setReferenceWallpaper] = useState<Wallpaper | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [usedFallbackMsg, setUsedFallbackMsg] = useState<string | null>(null);

  // Modals & Drawers
  const [selectedWallpaperForFullView, setSelectedWallpaperForFullView] = useState<Wallpaper | null>(null);
  const [savedWallpapers, setSavedWallpapers] = useState<Wallpaper[]>([]);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showFavorites, setShowFavorites] = useState<boolean>(false);

  // Load saved wallpapers from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('vibepaper_saved');
      if (stored) {
        setSavedWallpapers(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved wallpapers:', e);
    }
  }, []);

  // Trigger initial generation on mount
  useEffect(() => {
    generateWallpapers('rainy cyberpunk lo-fi city street', null);
  }, []);

  // Save wallpapers helper
  const saveToLocalStorage = (items: Wallpaper[]) => {
    setSavedWallpapers(items);
    try {
      localStorage.setItem('vibepaper_saved', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to persist saved wallpapers:', e);
    }
  };

  const handleToggleSave = (wp: Wallpaper, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const exists = savedWallpapers.some((item) => item.id === wp.id);
    if (exists) {
      const updated = savedWallpapers.filter((item) => item.id !== wp.id);
      saveToLocalStorage(updated);
    } else {
      const updated = [wp, ...savedWallpapers];
      saveToLocalStorage(updated);
    }
  };

  const isSaved = (id: string) => savedWallpapers.some((item) => item.id === id);

  // Main Generation Function
  const generateWallpapers = async (
    targetVibe?: string,
    refWp?: Wallpaper | null
  ) => {
    const finalVibe = (targetVibe !== undefined ? targetVibe : vibeInput).trim();
    if (!finalVibe) return;

    setIsGenerating(true);
    setError(null);
    setUsedFallbackMsg(null);

    const activeRef = refWp !== undefined ? refWp : referenceWallpaper;

    try {
      const response = await fetch('/api/generate-wallpapers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vibe: finalVibe,
          aspectRatio,
          imageSize,
          stylePreset,
          colorMood,
          count: 4,
          referenceImage: activeRef ? activeRef.url : null,
          referenceWallpaperId: activeRef ? activeRef.id : null,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to generate wallpapers');
      }

      const data: GenerateWallpaperResponse = await response.json();
      if (data.wallpapers && data.wallpapers.length > 0) {
        setCurrentBatch(data.wallpapers);
        if (data.usedFallback) {
          setUsedFallbackMsg('Note: Generated procedural ambient wallpapers.');
        }
      } else {
        throw new Error('No wallpapers generated.');
      }
    } catch (err: any) {
      console.error('Wallpaper generation error:', err);
      setError(err?.message || 'Something went wrong while generating wallpapers.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Trigger Remixing Mode
  const handleStartRemix = (wp: Wallpaper) => {
    setReferenceWallpaper(wp);
    // Pre-fill prompt suggestion if needed
    setVibeInput(`${wp.vibe} with glowing cyan rain and neon atmospheric fog`);
  };

  // Clear Remixing Mode
  const handleClearRemix = () => {
    setReferenceWallpaper(null);
  };

  // Handle Download Wallpaper
  const handleDownloadWallpaper = (wp: Wallpaper, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const link = document.createElement('a');
    link.href = wp.url;
    link.download = `vibepaper_${wp.vibe.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 20)}_${wp.variationIndex}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-fuchsia-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        savedCount={savedWallpapers.length}
        onOpenFavorites={() => setShowFavorites(true)}
        showSettings={showSettings}
        onToggleSettings={() => setShowSettings(!showSettings)}
        onNewBatch={() => generateWallpapers()}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
        
        {/* Active Remix Reference Banner */}
        {referenceWallpaper && (
          <RemixBanner
            referenceWallpaper={referenceWallpaper}
            onClearRemix={handleClearRemix}
          />
        )}

        {/* Primary Input Control Section */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4 backdrop-blur-xl">
          
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
              <Wand2 className="w-3.5 h-3.5 text-fuchsia-400" />
              <span>Describe Your Vibe</span>
            </label>
            <p className="text-xs text-slate-400 hidden sm:block">
              Describe the atmosphere, colors, or visual theme you want for your phone wallpaper batch.
            </p>
          </div>

          {/* Vibe Text Input & Generate Button */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              generateWallpapers();
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={vibeInput}
                onChange={(e) => setVibeInput(e.target.value)}
                placeholder='e.g., "rainy cyberpunk lo-fi", "minimalist pastel botanical", "liquid gold abstract"'
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium pr-10"
              />
              {vibeInput && (
                <button
                  type="button"
                  onClick={() => setVibeInput('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs font-bold p-1"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={isGenerating || !vibeInput.trim()}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-cyan-500 hover:from-fuchsia-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Generating 4 Variations...</span>
                </>
              ) : referenceWallpaper ? (
                <>
                  <RefreshCw className="w-4 h-4 text-fuchsia-200" />
                  <span>Remix 4 Variations</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  <span>Generate 4 Wallpapers</span>
                </>
              )}
            </button>
          </form>

          {/* Preset Quick Chips */}
          <div className="pt-2 border-t border-slate-800/80">
            <span className="text-[11px] font-semibold text-slate-400 block mb-2">
              Popular Vibe Ideas
            </span>
            <VibePresets
              activeVibe={vibeInput}
              onSelectPreset={(vibeText) => {
                setVibeInput(vibeText);
                generateWallpapers(vibeText);
              }}
            />
          </div>

        </div>

        {/* Collapsible Settings Bar */}
        {showSettings && (
          <SettingsBar
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
            imageSize={imageSize}
            setImageSize={setImageSize}
            stylePreset={stylePreset}
            setStylePreset={setStylePreset}
            colorMood={colorMood}
            setColorMood={setColorMood}
          />
        )}

        {/* Error message banner */}
        {error && (
          <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs flex items-center space-x-3 shadow-lg">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <div className="flex-1">
              <span className="font-bold">Generation Issue:</span> {error}
            </div>
            <button
              onClick={() => generateWallpapers()}
              className="px-3 py-1 rounded-xl bg-rose-900/80 hover:bg-rose-800 text-white font-semibold text-xs border border-rose-600 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Fallback note banner if applicable */}
        {usedFallbackMsg && !error && (
          <div className="px-4 py-2 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between">
            <span>{usedFallbackMsg}</span>
            <span className="text-[10px] text-amber-400/80">Gemini Engine Ready</span>
          </div>
        )}

        {/* Wallpaper Grid View */}
        <WallpaperGrid
          wallpapers={currentBatch}
          isGenerating={isGenerating}
          onSelectWallpaper={(wp) => setSelectedWallpaperForFullView(wp)}
          onRemixWallpaper={handleStartRemix}
          onDownloadWallpaper={handleDownloadWallpaper}
          onToggleSave={handleToggleSave}
          isSaved={isSaved}
          aspectRatio={aspectRatio}
        />

      </main>

      {/* Full-Screen Phone Preview Modal */}
      <FullViewModal
        wallpaper={selectedWallpaperForFullView}
        onClose={() => setSelectedWallpaperForFullView(null)}
        onRemix={handleStartRemix}
        onDownload={handleDownloadWallpaper}
        onToggleSave={handleToggleSave}
        isSaved={selectedWallpaperForFullView ? isSaved(selectedWallpaperForFullView.id) : false}
      />

      {/* Saved Favorites Drawer */}
      <FavoritesDrawer
        isOpen={showFavorites}
        onClose={() => setShowFavorites(false)}
        savedWallpapers={savedWallpapers}
        onSelectWallpaper={(wp) => setSelectedWallpaperForFullView(wp)}
        onRemoveFavorite={(id, e) => {
          e.stopPropagation();
          const updated = savedWallpapers.filter((w) => w.id !== id);
          saveToLocalStorage(updated);
        }}
        onDownloadWallpaper={handleDownloadWallpaper}
      />

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 py-6 px-4 text-center text-xs text-slate-500">
        <p>VibePaper • Mobile 9:16 Wallpaper Studio powered by Google Gemini AI</p>
      </footer>

    </div>
  );
}
