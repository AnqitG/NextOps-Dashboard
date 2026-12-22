import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  RefreshCw, 
  LogOut, 
  Activity, 
  Share2, 
  Check
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface TopBarProps {
  onLogout: () => void;
  refreshInterval: number | null;
  onRefreshIntervalChange: (interval: number | null) => void;
  onManualRefresh: () => void;
  isRefreshing: boolean;
  onlineCount: number;
  totalCount: number;
  lastUpdate: string;
  selectedDeviceId?: string;
  onSelectComponent?: (id: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onLogout,
  refreshInterval,
  onRefreshIntervalChange,
  onManualRefresh,
  isRefreshing,
  lastUpdate,
  selectedDeviceId = '',
  onSelectComponent
}) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy share link:', err);
    }
  };

  const handleLogoClick = () => {
    // If a device is currently selected, clicking logo clears the selection to root '/'
    if (selectedDeviceId) {
      onSelectComponent?.('');
    }
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 bg-slate-900/95 border-b border-slate-800 shadow-lg backdrop-blur-md">
      <div className="w-full px-4 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo & Plant Identifier (Clicking resets to Home '/') */}
          <div 
            id="brand-logo-home"
            onClick={handleLogoClick}
            className="flex items-center gap-3.5 min-w-max cursor-pointer select-none group"
            title="Anqit Gupta — NextOps Home (Digital Twin Overview)"
          >
            <BrandLogo size="sm" className="transition-transform group-hover:scale-[1.03]" />
            <div className="hidden sm:flex flex-col border-l border-slate-700/80 pl-3.5 py-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-100 tracking-tight font-sans">
                  Thermal Power Generation
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Unit 1 &bull; 660 MW Live
                </span>
              </div>
              <span className="text-[10.5px] font-medium text-slate-400 font-mono tracking-wide mt-0.5">
                AI-Powered Telemetry &bull; High-Fidelity Digital Twin
              </span>
            </div>
          </div>

          {/* Controls: Share Link, Polling Sync, Refresh, Logout */}
          <div className="flex items-center gap-3">
            {/* Share View / URL Deep-Link Button */}
            <button
              id="share-url-btn"
              onClick={handleCopyLink}
              title="Copy shareable link for this exact view (e.g. / or /device/CHIMNEY-01)"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer shadow-2xs ${
                copied
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>URL Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Share URL</span>
                </>
              )}
            </button>

            {/* Live Polling Status */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-mono">
              <Activity className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span>Synced: <strong className="text-slate-100">{lastUpdate}</strong></span>
            </div>

            {/* Refresh Interval Selector */}
            <select
              value={refreshInterval === null ? 'manual' : refreshInterval}
              onChange={(e) => {
                const val = e.target.value;
                onRefreshIntervalChange(val === 'manual' ? null : Number(val));
              }}
              className="px-2.5 py-1 text-xs font-mono font-medium rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 hover:bg-slate-800 cursor-pointer focus:outline-hidden"
            >
              <option value="2000">2s Live</option>
              <option value="5000">5s Live</option>
              <option value="15000">15s</option>
              <option value="manual">Manual</option>
            </select>

            {/* Manual Refresh Button */}
            <button
              onClick={onManualRefresh}
              disabled={isRefreshing}
              title="Refresh Telemetry"
              className="p-1.5 rounded-xl border border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-sky-400' : ''}`} />
            </button>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-1.5 rounded-xl border border-slate-700 bg-slate-800/60 hover:bg-red-500/15 hover:border-red-500/40 text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default TopBar;
