import React, { useState, useEffect } from 'react';
import { Wallpaper } from '../types';
import {
  X,
  Download,
  RefreshCw,
  Bookmark,
  BookmarkCheck,
  Smartphone,
  Eye,
  EyeOff,
  Copy,
  Check,
  Sparkles,
  Lock,
  Battery,
  Wifi,
  Signal,
  Bell,
  Camera,
  Flashlight
} from 'lucide-react';

interface FullViewModalProps {
  wallpaper: Wallpaper | null;
  onClose: () => void;
  onRemix: (wp: Wallpaper) => void;
  onDownload: (wp: Wallpaper) => void;
  onToggleSave: (wp: Wallpaper) => void;
  isSaved: boolean;
}

export const FullViewModal: React.FC<FullViewModalProps> = ({
  wallpaper,
  onClose,
  onRemix,
  onDownload,
  onToggleSave,
  isSaved,
}) => {
  const [showLockScreen, setShowLockScreen] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  useEffect(() => {
    // Format live phone time
    const now = new Date();
    setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    setCurrentDate(now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' }));
  }, [wallpaper]);

  if (!wallpaper) return null;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(wallpaper.vibe);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      
      {/* Container */}
      <div className="relative w-full max-w-4xl bg-slate-900/90 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row my-auto">
        
        {/* Top Close Button for Mobile */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 p-2 rounded-full bg-slate-950/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors md:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Interactive Phone Preview Canvas */}
        <div className="relative flex-1 bg-slate-950 p-4 sm:p-6 flex items-center justify-center min-h-[460px] sm:min-h-[580px] overflow-hidden">
          
          {/* Simulated Phone Device Frame */}
          <div className="relative w-[280px] sm:w-[320px] aspect-[9/16] bg-slate-900 rounded-[42px] p-2.5 shadow-2xl border-4 border-slate-800 shadow-indigo-500/10 ring-1 ring-slate-700/50 flex flex-col overflow-hidden">
            
            {/* Phone Screen Notch / Dynamic Island */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-24 h-5 bg-slate-950 rounded-full flex items-center justify-end px-2 space-x-1 border border-slate-800/80">
              <div className="w-2 h-2 rounded-full bg-slate-800" />
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-indigo-500/40" />
            </div>

            {/* Inner Wallpaper Display */}
            <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-slate-950 flex flex-col justify-between">
              
              {/* Actual Wallpaper Image */}
              <img
                src={wallpaper.url}
                alt={wallpaper.vibe}
                className="absolute inset-0 w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />

              {/* Lock Screen UI Overlay */}
              {showLockScreen && (
                <div className="relative z-20 h-full flex flex-col justify-between p-5 text-white select-none pointer-events-none animate-in fade-in duration-300 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/40">
                  
                  {/* Top Phone Status Bar */}
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-100/90 pt-1">
                    <span>09:41</span>
                    <div className="flex items-center space-x-1.5">
                      <Signal className="w-3 h-3" />
                      <Wifi className="w-3 h-3" />
                      <Battery className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Lock Screen Time & Date */}
                  <div className="text-center mt-6 space-y-0.5 drop-shadow-md">
                    <div className="flex items-center justify-center space-x-1 text-slate-200/80 text-[10px] font-medium tracking-wide uppercase">
                      <Lock className="w-2.5 h-2.5" />
                      <span>{currentDate || 'Tuesday, July 21'}</span>
                    </div>
                    <h2 className="text-5xl font-extralight tracking-tight text-white font-mono">
                      {currentTime || '09:41'}
                    </h2>
                  </div>

                  {/* Lock Screen Notification Widget Mock */}
                  <div className="mt-auto mb-6 bg-slate-950/40 backdrop-blur-md border border-white/10 rounded-2xl p-3 shadow-lg text-xs space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-300 font-medium">
                      <span className="flex items-center space-x-1 text-fuchsia-300 font-semibold">
                        <Sparkles className="w-3 h-3 inline mr-1" /> VibePaper AI
                      </span>
                      <span>Now</span>
                    </div>
                    <p className="text-[11px] text-slate-100 font-medium line-clamp-1">
                      Wallpaper: "{wallpaper.vibe}"
                    </p>
                  </div>

                  {/* Bottom Shortcuts */}
                  <div className="flex items-center justify-between pb-2">
                    <div className="w-9 h-9 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <Flashlight className="w-4 h-4 text-slate-200" />
                    </div>
                    <div className="w-24 h-1 rounded-full bg-white/70" />
                    <div className="w-9 h-9 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <Camera className="w-4 h-4 text-slate-200" />
                    </div>
                  </div>

                </div>
              )}

              {/* Bottom Home Indicator Line */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 w-28 h-1 bg-slate-200/50 rounded-full" />
            </div>

          </div>

          {/* Lock Screen Toggle Floating Button */}
          <button
            onClick={() => setShowLockScreen(!showLockScreen)}
            className="absolute bottom-4 left-4 z-30 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 shadow-lg hover:bg-slate-800 transition-all"
            title="Toggle Lock Screen Clock & Notification Overlay"
          >
            {showLockScreen ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-pink-400" />
                <span>Hide Lock Screen Overlay</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                <span>Show Lock Screen Overlay</span>
              </>
            )}
          </button>
        </div>

        {/* Right Side: Details & Actions Sidebar */}
        <div className="w-full md:w-80 p-5 sm:p-6 bg-slate-900 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-800 space-y-6">
          
          {/* Header & Prompt Info */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30">
                  Variation #{wallpaper.variationIndex}
                </span>
                <span className="text-xs text-slate-400 font-medium">9:16 Aspect</span>
              </div>

              {/* Close Button Desktop */}
              <button
                onClick={onClose}
                className="hidden md:flex p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                Vibe Prompt
              </label>
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs text-slate-200 leading-relaxed font-medium">
                "{wallpaper.vibe}"
              </div>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">Resolution</span>
                <span className="font-bold text-slate-200">{wallpaper.imageSize || '1K'}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">Aspect Ratio</span>
                <span className="font-bold text-cyan-400">{wallpaper.aspectRatio || '9:16'}</span>
              </div>
            </div>

            {/* Copy Prompt button */}
            <button
              onClick={handleCopyPrompt}
              className="w-full py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-slate-300 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Vibe Prompt</span>
                </>
              )}
            </button>
          </div>

          {/* Primary Action Buttons */}
          <div className="space-y-2.5 pt-4 border-t border-slate-800">
            
            {/* Download Button */}
            <button
              onClick={() => onDownload(wallpaper)}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Full Wallpaper</span>
            </button>

            {/* Remix Button */}
            <button
              onClick={() => {
                onRemix(wallpaper);
                onClose();
              }}
              className="w-full py-3 px-4 rounded-xl bg-fuchsia-600/20 hover:bg-fuchsia-600/30 border border-fuchsia-500/50 text-fuchsia-200 font-bold text-sm transition-all flex items-center justify-center space-x-2"
            >
              <RefreshCw className="w-4 h-4 text-fuchsia-400" />
              <span>Remix Batch Using This Image</span>
            </button>

            {/* Save / Bookmark Button */}
            <button
              onClick={() => onToggleSave(wallpaper)}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 transition-all ${
                isSaved
                  ? 'bg-pink-500/20 border-pink-500/60 text-pink-300'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-pink-400" />
                  <span>Saved in Collection</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4 text-pink-400" />
                  <span>Save to Favorites</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
