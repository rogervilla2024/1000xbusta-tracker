import React, { useState, useEffect, useRef } from 'react';
import { GAME_CONFIG, isMegaBust, getMultiplierTier } from '../config/gameConfig';
import {
  formatMultiplier,
  formatRelativeTime,
  formatTime,
  getMultiplierColorClass,
  getBustDescription
} from '../utils/formatters';
import { Zap, TrendingUp, Clock, Hash, Flame, Star, Trophy } from 'lucide-react';

/**
 * Individual Bust Item Component
 */
function BustItem({ round, isNew = false, showDetails = false }) {
  const multiplier = round.bustPoint || round.multiplier || 1;
  const isMega = isMegaBust(multiplier);
  const tier = getMultiplierTier(multiplier);
  const colorClass = getMultiplierColorClass(multiplier);

  return (
    <div
      className={`
        relative p-4 rounded-lg border transition-all duration-300
        ${isMega
          ? 'bg-gradient-to-r from-gold-900/30 via-busta-900/30 to-gold-900/30 border-gold-500/50 explosive-highlight'
          : 'bg-dark-800/50 border-dark-700 hover:border-dark-600'
        }
        ${isNew ? 'animate-slide-down' : ''}
        ${isMega && isNew ? 'bust-shake' : ''}
      `}
    >
      {/* Mega Bust Badge */}
      {isMega && (
        <div className="absolute -top-2 -right-2 z-10">
          <div className="mega-bust-badge">
            <Flame className="w-4 h-4" />
            MEGA BUST
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        {/* Multiplier Display */}
        <div className="flex items-center gap-3">
          <div className={`
            w-12 h-12 rounded-lg flex items-center justify-center
            ${isMega
              ? 'bg-mega-gradient animate-mega-pulse'
              : tier.min >= 100
                ? 'bg-busta-gradient'
                : tier.min >= 10
                  ? 'bg-purple-600/30'
                  : tier.min >= 2
                    ? 'bg-green-600/30'
                    : 'bg-dark-700'
            }
          `}>
            {isMega ? (
              <Trophy className="w-6 h-6 text-white" />
            ) : tier.min >= 100 ? (
              <Flame className="w-6 h-6 text-white" />
            ) : tier.min >= 10 ? (
              <Star className="w-6 h-6 text-purple-300" />
            ) : (
              <TrendingUp className={`w-6 h-6 ${tier.min >= 2 ? 'text-green-400' : 'text-dark-400'}`} />
            )}
          </div>

          <div>
            <div className={`text-2xl font-bold font-mono ${colorClass} ${isMega ? 'animate-fire' : ''}`}>
              {formatMultiplier(multiplier)}
            </div>
            <div className="text-xs text-dark-400">
              {getBustDescription(multiplier)}
            </div>
          </div>
        </div>

        {/* Timestamp & Details */}
        <div className="text-right">
          <div className="flex items-center gap-1 text-sm text-dark-400">
            <Clock className="w-3 h-3" />
            {formatRelativeTime(round.timestamp || round.createdAt)}
          </div>
          {showDetails && round.roundId && (
            <div className="flex items-center gap-1 text-xs text-dark-500 mt-1">
              <Hash className="w-3 h-3" />
              {round.roundId.toString().slice(-8)}
            </div>
          )}
        </div>
      </div>

      {/* Tier Indicator Bar */}
      <div className="mt-3 h-1 rounded-full bg-dark-700 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isMega
              ? 'bg-mega-gradient'
              : tier.min >= 100
                ? 'bg-busta-gradient'
                : tier.min >= 10
                  ? 'bg-purple-500'
                  : tier.min >= 2
                    ? 'bg-green-500'
                    : 'bg-dark-500'
          }`}
          style={{ width: `${Math.min((multiplier / 10) * 100, 100)}%` }}
        />
      </div>
    </div>
  );
}

/**
 * Compact Bust Item for Horizontal Display
 */
function CompactBustItem({ round, isNew = false }) {
  const multiplier = round.bustPoint || round.multiplier || 1;
  const isMega = isMegaBust(multiplier);
  const colorClass = getMultiplierColorClass(multiplier);

  return (
    <div
      className={`
        inline-flex items-center gap-2 px-3 py-2 rounded-lg border whitespace-nowrap
        ${isMega
          ? 'bg-mega-gradient border-gold-500/50 animate-mega-pulse'
          : 'bg-dark-800/50 border-dark-700'
        }
        ${isNew ? 'animate-boom' : ''}
      `}
    >
      {isMega && <Flame className="w-4 h-4 text-white" />}
      <span className={`font-bold font-mono ${colorClass}`}>
        {formatMultiplier(multiplier)}
      </span>
    </div>
  );
}

/**
 * Live Feed Component
 */
function LiveFeed({
  rounds = [],
  maxItems = GAME_CONFIG.display.liveLimit,
  variant = 'list', // 'list' | 'horizontal' | 'compact'
  showMegaBustsOnly = false,
  onNewRound = null,
  className = ''
}) {
  const [displayRounds, setDisplayRounds] = useState([]);
  const [newRoundIds, setNewRoundIds] = useState(new Set());
  const prevRoundsRef = useRef([]);

  // Update display rounds when rounds change
  useEffect(() => {
    let filtered = showMegaBustsOnly
      ? rounds.filter(r => isMegaBust(r.bustPoint || r.multiplier))
      : rounds;

    filtered = filtered.slice(0, maxItems);

    // Track new rounds
    if (prevRoundsRef.current.length > 0) {
      const prevIds = new Set(prevRoundsRef.current.map(r => r.roundId || r.id));
      const newIds = new Set();

      filtered.forEach(round => {
        const id = round.roundId || round.id;
        if (!prevIds.has(id)) {
          newIds.add(id);
          onNewRound?.(round);
        }
      });

      if (newIds.size > 0) {
        setNewRoundIds(newIds);
        // Clear "new" status after animation
        setTimeout(() => setNewRoundIds(new Set()), 1000);
      }
    }

    prevRoundsRef.current = filtered;
    setDisplayRounds(filtered);
  }, [rounds, maxItems, showMegaBustsOnly, onNewRound]);

  // Horizontal variant
  if (variant === 'horizontal') {
    return (
      <div className={`overflow-x-auto scrollbar-hide ${className}`}>
        <div className="flex gap-2 py-2">
          {displayRounds.map((round, index) => (
            <CompactBustItem
              key={round.roundId || round.id || index}
              round={round}
              isNew={newRoundIds.has(round.roundId || round.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  // Compact variant (grid)
  if (variant === 'compact') {
    return (
      <div className={`grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2 ${className}`}>
        {displayRounds.map((round, index) => {
          const multiplier = round.bustPoint || round.multiplier || 1;
          const isMega = isMegaBust(multiplier);
          const colorClass = getMultiplierColorClass(multiplier);
          const isNew = newRoundIds.has(round.roundId || round.id);

          return (
            <div
              key={round.roundId || round.id || index}
              className={`
                relative p-2 rounded text-center border
                ${isMega
                  ? 'bg-mega-gradient border-gold-500/50'
                  : 'bg-dark-800/50 border-dark-700'
                }
                ${isNew ? 'animate-boom' : ''}
              `}
              title={`${formatMultiplier(multiplier)} - ${formatTime(round.timestamp || round.createdAt)}`}
            >
              {isMega && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
              )}
              <span className={`text-sm font-bold font-mono ${colorClass}`}>
                {formatMultiplier(multiplier, false)}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // List variant (default)
  return (
    <div className={`space-y-3 ${className}`}>
      {displayRounds.length === 0 ? (
        <div className="text-center py-8 text-dark-400">
          <Zap className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>Waiting for bust data...</p>
        </div>
      ) : (
        displayRounds.map((round, index) => (
          <BustItem
            key={round.roundId || round.id || index}
            round={round}
            isNew={newRoundIds.has(round.roundId || round.id)}
            showDetails={true}
          />
        ))
      )}
    </div>
  );
}

/**
 * Mega Bust Highlight Component
 */
export function MegaBustHighlight({ megaBusts = [], limit = 5 }) {
  const topMegaBusts = megaBusts
    .sort((a, b) => (b.bustPoint || b.multiplier) - (a.bustPoint || a.multiplier))
    .slice(0, limit);

  if (topMegaBusts.length === 0) {
    return (
      <div className="card-gold p-6 text-center">
        <Trophy className="w-12 h-12 mx-auto mb-3 text-gold-400/50" />
        <h3 className="text-lg font-semibold text-dark-300">No Mega Busts Yet</h3>
        <p className="text-sm text-dark-400 mt-1">
          Mega Busts occur at {GAME_CONFIG.megaBustThreshold.toLocaleString()}x and above
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {topMegaBusts.map((round, index) => {
        const multiplier = round.bustPoint || round.multiplier;

        return (
          <div
            key={round.roundId || round.id || index}
            className="flex items-center gap-4 p-4 bg-gradient-to-r from-gold-900/20 to-busta-900/20 rounded-lg border border-gold-500/30"
          >
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center font-bold
              ${index === 0
                ? 'bg-gold-400 text-dark-900'
                : index === 1
                  ? 'bg-dark-300 text-dark-900'
                  : index === 2
                    ? 'bg-amber-600 text-white'
                    : 'bg-dark-700 text-dark-300'
              }
            `}>
              #{index + 1}
            </div>

            <div className="flex-grow">
              <div className="text-xl font-bold font-mono text-gold-300 animate-glow-gold">
                {formatMultiplier(multiplier)}
              </div>
              <div className="text-xs text-dark-400">
                {formatRelativeTime(round.timestamp || round.createdAt)}
              </div>
            </div>

            <Flame className="w-6 h-6 text-gold-400" />
          </div>
        );
      })}
    </div>
  );
}

export { BustItem, CompactBustItem };
export default LiveFeed;
