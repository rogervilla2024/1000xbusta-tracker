import React, { useState, useEffect, useCallback } from 'react';
import { GAME_CONFIG, isMegaBust } from '../config/gameConfig';
import { useStats, useMegaBustTracker } from '../hooks/useStats';
import { useWebSocket } from '../hooks/useWebSocket';
import LiveFeed, { MegaBustHighlight } from '../components/LiveFeed';
import {
  formatMultiplier,
  formatNumber,
  formatPercentage,
  formatRelativeTime,
  formatDuration,
  getMultiplierColorClass
} from '../utils/formatters';
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Zap,
  Target,
  Clock,
  BarChart3,
  Flame,
  AlertTriangle,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Trophy,
  Percent,
  Hash,
  Timer,
  Star
} from 'lucide-react';

/**
 * Statistics Card Component
 */
function StatCard({ title, value, subtitle, icon: Icon, variant = 'default', trend = null, className = '' }) {
  const variants = {
    default: 'card',
    busta: 'card-busta',
    gold: 'card-gold',
    mega: 'bg-gradient-to-br from-gold-900/30 via-busta-900/30 to-gold-900/30 border border-gold-500/30 rounded-xl'
  };

  return (
    <div className={`${variants[variant]} p-5 ${className}`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`
          p-2 rounded-lg
          ${variant === 'gold' || variant === 'mega' ? 'bg-gold-500/20' : 'bg-busta-600/20'}
        `}>
          <Icon className={`w-5 h-5 ${variant === 'gold' || variant === 'mega' ? 'text-gold-400' : 'text-busta-400'}`} />
        </div>
        {trend !== null && (
          <div className={`flex items-center gap-1 text-sm ${trend >= 0 ? 'text-green-400' : 'text-busta-400'}`}>
            {trend >= 0 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            {Math.abs(trend).toFixed(2)}%
          </div>
        )}
      </div>
      <div className={`stat-value ${variant === 'mega' ? 'text-gold-300' : 'text-white'}`}>
        {value}
      </div>
      <div className="stat-label mt-1">{title}</div>
      {subtitle && (
        <div className="text-xs text-dark-500 mt-2">{subtitle}</div>
      )}
    </div>
  );
}

/**
 * Quick Stats Bar Component
 */
function QuickStatsBar({ stats }) {
  if (!stats) return null;

  const items = [
    { label: '2x+', value: stats.above2xPercent, count: stats.above2x },
    { label: '5x+', value: stats.above5xPercent, count: stats.above5x },
    { label: '10x+', value: stats.above10xPercent, count: stats.above10x },
    { label: '100x+', value: stats.above100xPercent, count: stats.above100x },
    { label: '1000x+', value: stats.above1000xPercent, count: stats.above1000x, isMega: true }
  ];

  return (
    <div className="grid grid-cols-5 gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className={`
            p-3 rounded-lg text-center border
            ${item.isMega
              ? 'bg-mega-gradient border-gold-500/30'
              : 'bg-dark-800/50 border-dark-700'
            }
          `}
        >
          <div className={`text-lg font-bold font-mono ${item.isMega ? 'text-white' : 'text-white'}`}>
            {formatPercentage(item.value, 1)}
          </div>
          <div className={`text-xs ${item.isMega ? 'text-gold-200' : 'text-dark-400'}`}>
            {item.label}
          </div>
          <div className={`text-xs mt-1 ${item.isMega ? 'text-gold-300' : 'text-dark-500'}`}>
            ({formatNumber(item.count)})
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Mega Bust Counter Component
 */
function MegaBustCounter({ megaBustData }) {
  if (!megaBustData) return null;

  return (
    <div className="card-gold p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Flame className="w-5 h-5 text-gold-400" />
          Mega Bust Tracker
        </h3>
        <div className="mega-bust-badge">
          <Trophy className="w-4 h-4" />
          {formatNumber(megaBustData.count)} Total
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-dark-800/50 rounded-lg">
          <div className="text-2xl font-bold font-mono text-gold-300">
            {megaBustData.highestMegaBust
              ? formatMultiplier(megaBustData.highestMegaBust.bustPoint || megaBustData.highestMegaBust.multiplier)
              : '-'
            }
          </div>
          <div className="text-xs text-dark-400 mt-1">Highest Mega Bust</div>
        </div>

        <div className="text-center p-3 bg-dark-800/50 rounded-lg">
          <div className="text-2xl font-bold font-mono text-white">
            {formatNumber(megaBustData.roundsSinceLastMegaBust)}
          </div>
          <div className="text-xs text-dark-400 mt-1">Rounds Since Last</div>
        </div>

        <div className="text-center p-3 bg-dark-800/50 rounded-lg">
          <div className="text-2xl font-bold font-mono text-white">
            {megaBustData.timeSinceLastMegaBust
              ? formatDuration(megaBustData.timeSinceLastMegaBust)
              : '-'
            }
          </div>
          <div className="text-xs text-dark-400 mt-1">Time Since Last</div>
        </div>

        <div className="text-center p-3 bg-dark-800/50 rounded-lg">
          <div className="text-2xl font-bold font-mono text-busta-400">
            {formatPercentage(megaBustData.frequency, 2)}
          </div>
          <div className="text-xs text-dark-400 mt-1">Mega Bust Rate</div>
        </div>
      </div>

      {megaBustData.lastMegaBust && (
        <div className="mt-4 p-3 bg-gradient-to-r from-gold-900/20 to-busta-900/20 rounded-lg border border-gold-500/20">
          <div className="flex items-center justify-between">
            <span className="text-sm text-dark-400">Last Mega Bust:</span>
            <span className="text-lg font-bold font-mono text-gold-300 animate-glow-gold">
              {formatMultiplier(megaBustData.lastMegaBust.bustPoint || megaBustData.lastMegaBust.multiplier)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Distribution Chart Component
 */
function DistributionChart({ distribution }) {
  if (!distribution) return null;

  const maxValue = Math.max(...Object.values(distribution));

  const labels = {
    '1.00-1.50': { label: '1-1.5x', color: 'bg-dark-500' },
    '1.50-2.00': { label: '1.5-2x', color: 'bg-dark-400' },
    '2.00-5.00': { label: '2-5x', color: 'bg-green-500' },
    '5.00-10.00': { label: '5-10x', color: 'bg-blue-500' },
    '10.00-50.00': { label: '10-50x', color: 'bg-purple-500' },
    '50.00-100.00': { label: '50-100x', color: 'bg-gold-500' },
    '100.00-1000.00': { label: '100-1Kx', color: 'bg-busta-500' },
    '1000.00+': { label: 'Mega Bust', color: 'bg-mega-gradient' }
  };

  return (
    <div className="space-y-3">
      {Object.entries(distribution).map(([range, count]) => {
        const config = labels[range];
        const percentage = maxValue > 0 ? (count / maxValue) * 100 : 0;
        const isMega = range === '1000.00+';

        return (
          <div key={range} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className={isMega ? 'text-gold-300 font-semibold' : 'text-dark-300'}>
                {config.label}
              </span>
              <span className={isMega ? 'text-gold-400 font-mono' : 'text-dark-400 font-mono'}>
                {formatNumber(count)}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className={`h-full rounded-full transition-all duration-500 ${config.color}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Home Page Component
 */
function HomePage() {
  const [showAllHistory, setShowAllHistory] = useState(false);

  // Fetch statistics
  const {
    stats,
    history,
    megaBusts,
    derivedStats,
    loading,
    error,
    lastUpdated,
    addRound,
    refresh
  } = useStats({ autoFetch: true, refreshInterval: 30000 });

  // Mega Bust tracker
  const megaBustData = useMegaBustTracker(history);

  // WebSocket for live updates
  const ws = useWebSocket({
    autoConnect: true,
    onMessage: useCallback((data) => {
      if (data.type === 'bust' || data.type === 'round') {
        addRound(data.data || data);
      }
    }, [addRound])
  });

  // Generate demo data if no real data
  useEffect(() => {
    if (!loading && history.length === 0) {
      // Generate demo rounds for display
      const demoRounds = Array.from({ length: 50 }, (_, i) => {
        // Weighted random multiplier generation
        const rand = Math.random();
        let multiplier;
        if (rand < 0.3) multiplier = 1 + Math.random() * 0.5;
        else if (rand < 0.5) multiplier = 1.5 + Math.random() * 0.5;
        else if (rand < 0.75) multiplier = 2 + Math.random() * 3;
        else if (rand < 0.88) multiplier = 5 + Math.random() * 5;
        else if (rand < 0.95) multiplier = 10 + Math.random() * 40;
        else if (rand < 0.98) multiplier = 50 + Math.random() * 50;
        else if (rand < 0.995) multiplier = 100 + Math.random() * 900;
        else multiplier = 1000 + Math.random() * 9000; // Mega Bust!

        return {
          id: i,
          roundId: `DEMO${Date.now()}${i}`,
          bustPoint: multiplier,
          multiplier: multiplier,
          timestamp: new Date(Date.now() - i * 30000).toISOString(),
          createdAt: new Date(Date.now() - i * 30000).toISOString()
        };
      });

      demoRounds.forEach(round => addRound(round));
    }
  }, [loading, history.length, addRound]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display text-white flex items-center gap-3">
              <Zap className="w-8 h-8 text-busta-500" />
              Live Statistics
            </h1>
            <p className="text-dark-400 mt-2">
              Real-time {GAME_CONFIG.name} multiplier tracking - Up to {GAME_CONFIG.maxMultiplier.toLocaleString()}x
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className={`
              flex items-center gap-2 px-3 py-2 rounded-lg
              ${ws.isConnected ? 'bg-green-900/30 text-green-400' : 'bg-busta-900/30 text-busta-400'}
            `}>
              <div className={`w-2 h-2 rounded-full ${ws.isConnected ? 'bg-green-400 animate-pulse' : 'bg-busta-400'}`} />
              <span className="text-sm font-medium">
                {ws.isConnected ? 'Live' : 'Connecting...'}
              </span>
            </div>

            {/* Refresh Button */}
            <button
              onClick={refresh}
              disabled={loading}
              className="btn-outline flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Last Updated */}
        {lastUpdated && (
          <div className="mt-2 text-sm text-dark-500 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Last updated: {formatRelativeTime(lastUpdated)}
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-6 p-4 bg-busta-900/30 border border-busta-600/50 rounded-lg flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-busta-400 flex-shrink-0" />
          <div>
            <p className="text-busta-300 font-medium">Connection Error</p>
            <p className="text-sm text-busta-400">{error}</p>
          </div>
        </div>
      )}

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Average Bust"
          value={derivedStats ? formatMultiplier(derivedStats.average) : '-'}
          subtitle="Last 100 rounds"
          icon={Target}
          variant="busta"
        />
        <StatCard
          title="Highest Bust"
          value={derivedStats ? formatMultiplier(derivedStats.max) : '-'}
          subtitle={derivedStats?.max >= 1000 ? 'MEGA BUST!' : 'Maximum observed'}
          icon={TrendingUp}
          variant={derivedStats?.max >= 1000 ? 'mega' : 'gold'}
        />
        <StatCard
          title="Mega Busts"
          value={derivedStats ? formatNumber(derivedStats.megaBustCount) : '-'}
          subtitle={`1000x+ (${derivedStats ? formatPercentage(derivedStats.above1000xPercent, 2) : '-'})`}
          icon={Flame}
          variant="gold"
        />
        <StatCard
          title="Total Rounds"
          value={derivedStats ? formatNumber(derivedStats.totalRounds) : '-'}
          subtitle="Tracked rounds"
          icon={Hash}
        />
      </div>

      {/* Quick Stats Bar */}
      {derivedStats && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Percent className="w-5 h-5 text-busta-400" />
            Threshold Distribution
          </h2>
          <QuickStatsBar stats={derivedStats} />
        </div>
      )}

      {/* Mega Bust Counter Section */}
      <div className="mb-8" id="mega-busts">
        <MegaBustCounter megaBustData={megaBustData} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Live Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Busts Header */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-busta-400" />
                Recent Busts
              </h2>
              <div className="live-indicator">
                <span className="live-dot" />
                <span className="text-sm">Live Feed</span>
              </div>
            </div>

            {/* Horizontal Quick View */}
            <div className="mb-4 pb-4 border-b border-dark-700">
              <LiveFeed
                rounds={history}
                maxItems={15}
                variant="horizontal"
              />
            </div>

            {/* List View */}
            <LiveFeed
              rounds={history}
              maxItems={showAllHistory ? 50 : 10}
              variant="list"
            />

            {history.length > 10 && (
              <button
                onClick={() => setShowAllHistory(!showAllHistory)}
                className="w-full mt-4 btn-outline flex items-center justify-center gap-2"
              >
                {showAllHistory ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Show Less
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Show More ({history.length - 10} more)
                  </>
                )}
              </button>
            )}
          </div>

          {/* Compact Grid View */}
          <div className="card p-6" id="history">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-busta-400" />
              History Grid
            </h2>
            <LiveFeed
              rounds={history}
              maxItems={100}
              variant="compact"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Mega Busts */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-gold-400" />
              Top Mega Busts
            </h2>
            <MegaBustHighlight megaBusts={megaBusts} limit={5} />
          </div>

          {/* Distribution */}
          {derivedStats && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-busta-400" />
                Distribution
              </h2>
              <DistributionChart distribution={derivedStats.distribution} />
            </div>
          )}

          {/* Game Info */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-gold-400" />
              Game Info
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Game</span>
                <span className="text-white font-medium">{GAME_CONFIG.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Provider</span>
                <span className="text-white">{GAME_CONFIG.provider}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">RTP</span>
                <span className="text-green-400 font-mono">{GAME_CONFIG.rtp}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">House Edge</span>
                <span className="text-busta-400 font-mono">{GAME_CONFIG.houseEdge}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Max Multiplier</span>
                <span className="text-gold-400 font-mono font-bold">
                  {GAME_CONFIG.maxMultiplier.toLocaleString()}x
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Mega Bust Threshold</span>
                <span className="text-gold-300 font-mono">
                  {GAME_CONFIG.megaBustThreshold.toLocaleString()}x+
                </span>
              </div>
            </div>
          </div>

          {/* Responsible Gambling Reminder */}
          <div className="card-busta p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-white mb-2">Play Responsibly</h3>
                <p className="text-sm text-dark-400 leading-relaxed">
                  Past results do NOT predict future outcomes.
                  Each round is completely independent and random.
                  Never chase losses. Set limits and stick to them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
