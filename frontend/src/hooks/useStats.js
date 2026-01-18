import { useState, useEffect, useCallback, useMemo } from 'react';
import { GAME_CONFIG, isMegaBust } from '../config/gameConfig';

/**
 * Custom hook for fetching and managing 1000x Busta statistics
 */
export function useStats(options = {}) {
  const {
    autoFetch = true,
    refreshInterval = 30000, // 30 seconds
    initialData = null
  } = options;

  const [stats, setStats] = useState(initialData);
  const [history, setHistory] = useState([]);
  const [megaBusts, setMegaBusts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch stats from API
  const fetchStats = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch(`${GAME_CONFIG.api.baseUrl}${GAME_CONFIG.api.endpoints.stats}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setStats(data);
      setLastUpdated(new Date());
      return data;
    } catch (e) {
      setError(e.message);
      return null;
    }
  }, []);

  // Fetch history from API
  const fetchHistory = useCallback(async (limit = GAME_CONFIG.display.historyLimit) => {
    try {
      const response = await fetch(
        `${GAME_CONFIG.api.baseUrl}${GAME_CONFIG.api.endpoints.history}?limit=${limit}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setHistory(data);

      // Extract mega busts
      const megaBustRounds = data.filter(round => isMegaBust(round.bustPoint || round.multiplier));
      setMegaBusts(megaBustRounds);

      return data;
    } catch (e) {
      setError(e.message);
      return [];
    }
  }, []);

  // Fetch all data
  const fetchAll = useCallback(async () => {
    setLoading(true);
    await Promise.all([fetchStats(), fetchHistory()]);
    setLoading(false);
  }, [fetchStats, fetchHistory]);

  // Add new round to history (for live updates)
  const addRound = useCallback((round) => {
    setHistory(prev => {
      const newHistory = [round, ...prev].slice(0, GAME_CONFIG.display.historyLimit);
      return newHistory;
    });

    // Check if it's a Mega Bust
    if (isMegaBust(round.bustPoint || round.multiplier)) {
      setMegaBusts(prev => [round, ...prev].slice(0, 50));
    }

    setLastUpdated(new Date());
  }, []);

  // Calculate derived statistics
  const derivedStats = useMemo(() => {
    if (!history.length) return null;

    const multipliers = history.map(h => h.bustPoint || h.multiplier || 1);

    // Basic stats
    const average = multipliers.reduce((a, b) => a + b, 0) / multipliers.length;
    const max = Math.max(...multipliers);
    const min = Math.min(...multipliers);
    const median = [...multipliers].sort((a, b) => a - b)[Math.floor(multipliers.length / 2)];

    // Threshold counts
    const above2x = multipliers.filter(m => m >= 2).length;
    const above5x = multipliers.filter(m => m >= 5).length;
    const above10x = multipliers.filter(m => m >= 10).length;
    const above100x = multipliers.filter(m => m >= 100).length;
    const above1000x = multipliers.filter(m => m >= 1000).length; // Mega Busts!
    const above10000x = multipliers.filter(m => m >= 10000).length;

    // Percentages
    const totalRounds = multipliers.length;
    const above2xPercent = (above2x / totalRounds) * 100;
    const above5xPercent = (above5x / totalRounds) * 100;
    const above10xPercent = (above10x / totalRounds) * 100;
    const above100xPercent = (above100x / totalRounds) * 100;
    const above1000xPercent = (above1000x / totalRounds) * 100;
    const above10000xPercent = (above10000x / totalRounds) * 100;

    // Current streaks
    let currentAbove2xStreak = 0;
    let currentBelow2xStreak = 0;

    for (const m of multipliers) {
      if (m >= 2) {
        if (currentBelow2xStreak > 0) break;
        currentAbove2xStreak++;
      } else {
        if (currentAbove2xStreak > 0) break;
        currentBelow2xStreak++;
      }
    }

    // Distribution buckets
    const distribution = {
      '1.00-1.50': multipliers.filter(m => m >= 1 && m < 1.5).length,
      '1.50-2.00': multipliers.filter(m => m >= 1.5 && m < 2).length,
      '2.00-5.00': multipliers.filter(m => m >= 2 && m < 5).length,
      '5.00-10.00': multipliers.filter(m => m >= 5 && m < 10).length,
      '10.00-50.00': multipliers.filter(m => m >= 10 && m < 50).length,
      '50.00-100.00': multipliers.filter(m => m >= 50 && m < 100).length,
      '100.00-1000.00': multipliers.filter(m => m >= 100 && m < 1000).length,
      '1000.00+': multipliers.filter(m => m >= 1000).length, // Mega Bust
    };

    return {
      average,
      max,
      min,
      median,
      totalRounds,
      above2x,
      above5x,
      above10x,
      above100x,
      above1000x,
      above10000x,
      above2xPercent,
      above5xPercent,
      above10xPercent,
      above100xPercent,
      above1000xPercent,
      above10000xPercent,
      currentAbove2xStreak,
      currentBelow2xStreak,
      distribution,
      megaBustCount: above1000x
    };
  }, [history]);

  // Auto-fetch on mount
  useEffect(() => {
    if (autoFetch) {
      fetchAll();
    }
  }, [autoFetch, fetchAll]);

  // Auto-refresh
  useEffect(() => {
    if (!autoFetch || !refreshInterval) return;

    const interval = setInterval(() => {
      fetchStats();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoFetch, refreshInterval, fetchStats]);

  return {
    stats,
    history,
    megaBusts,
    derivedStats,
    loading,
    error,
    lastUpdated,
    fetchStats,
    fetchHistory,
    fetchAll,
    addRound,
    refresh: fetchAll
  };
}

/**
 * Hook for tracking Mega Bust events specifically
 */
export function useMegaBustTracker(history) {
  return useMemo(() => {
    const megaBusts = history.filter(round =>
      isMegaBust(round.bustPoint || round.multiplier)
    );

    // Time since last Mega Bust
    const lastMegaBust = megaBusts[0];
    let timeSinceLastMegaBust = null;
    let roundsSinceLastMegaBust = 0;

    if (lastMegaBust) {
      timeSinceLastMegaBust = new Date() - new Date(lastMegaBust.timestamp);
      roundsSinceLastMegaBust = history.indexOf(lastMegaBust);
    }

    // Highest Mega Bust
    const highestMegaBust = megaBusts.reduce((max, round) => {
      const value = round.bustPoint || round.multiplier;
      return value > (max?.bustPoint || max?.multiplier || 0) ? round : max;
    }, null);

    // Mega Bust frequency
    const megaBustFrequency = history.length > 0
      ? (megaBusts.length / history.length) * 100
      : 0;

    return {
      megaBusts,
      count: megaBusts.length,
      lastMegaBust,
      timeSinceLastMegaBust,
      roundsSinceLastMegaBust,
      highestMegaBust,
      frequency: megaBustFrequency
    };
  }, [history]);
}

export default useStats;
