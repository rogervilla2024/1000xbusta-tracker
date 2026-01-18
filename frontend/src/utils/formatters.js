import { GAME_CONFIG, getMultiplierTier, isMegaBust } from '../config/gameConfig';

/**
 * Format a multiplier value for display
 * @param {number} value - The multiplier value
 * @param {boolean} showX - Whether to append 'x' suffix
 * @returns {string} Formatted multiplier string
 */
export function formatMultiplier(value, showX = true) {
  if (value === null || value === undefined || isNaN(value)) {
    return showX ? '-.--x' : '-.--';
  }

  const num = parseFloat(value);
  let formatted;

  if (num >= 1000000) {
    formatted = `${(num / 1000000).toFixed(2)}M`;
  } else if (num >= 100000) {
    formatted = `${(num / 1000).toFixed(0)}K`;
  } else if (num >= 10000) {
    formatted = `${(num / 1000).toFixed(1)}K`;
  } else if (num >= 1000) {
    formatted = `${(num / 1000).toFixed(2)}K`;
  } else if (num >= 100) {
    formatted = num.toFixed(1);
  } else {
    formatted = num.toFixed(GAME_CONFIG.display.decimalPlaces);
  }

  return showX ? `${formatted}x` : formatted;
}

/**
 * Format a large number with commas
 * @param {number} value - The number to format
 * @returns {string} Formatted number string
 */
export function formatNumber(value) {
  if (value === null || value === undefined || isNaN(value)) {
    return '-';
  }
  return value.toLocaleString('en-US');
}

/**
 * Format a percentage value
 * @param {number} value - The percentage value (0-100)
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export function formatPercentage(value, decimals = 2) {
  if (value === null || value === undefined || isNaN(value)) {
    return '-.--';
  }
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format a timestamp to relative time
 * @param {Date|string|number} timestamp - The timestamp
 * @returns {string} Relative time string
 */
export function formatRelativeTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 5) return 'Just now';
  if (seconds < 60) return `${seconds}s ago`;
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Format a timestamp to full date time
 * @param {Date|string|number} timestamp - The timestamp
 * @returns {string} Formatted date time string
 */
export function formatDateTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

/**
 * Format a timestamp to time only
 * @param {Date|string|number} timestamp - The timestamp
 * @returns {string} Formatted time string
 */
export function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

/**
 * Get CSS class for multiplier value
 * @param {number} multiplier - The multiplier value
 * @returns {string} CSS class name
 */
export function getMultiplierColorClass(multiplier) {
  const tier = getMultiplierTier(multiplier);
  return tier.class;
}

/**
 * Get inline color style for multiplier
 * @param {number} multiplier - The multiplier value
 * @returns {string} Color hex code
 */
export function getMultiplierColor(multiplier) {
  if (multiplier >= 1000) return '#fcd34d'; // Gold for Mega Bust
  if (multiplier >= 100) return '#dc2626'; // Red for Legendary
  if (multiplier >= 50) return '#fbbf24'; // Gold for Epic
  if (multiplier >= 10) return '#a855f7'; // Purple for Great
  if (multiplier >= 5) return '#3b82f6'; // Blue for Good
  if (multiplier >= 2) return '#22c55e'; // Green for Normal
  if (multiplier >= 1.5) return '#ffffff'; // White for Low
  return '#64748b'; // Gray for Bust
}

/**
 * Format a game round ID
 * @param {string|number} id - The round ID
 * @returns {string} Formatted round ID
 */
export function formatRoundId(id) {
  if (!id) return '-';
  const str = id.toString();
  if (str.length <= 8) return `#${str}`;
  return `#${str.slice(-8)}`;
}

/**
 * Calculate streak text
 * @param {number} count - Streak count
 * @param {string} type - Streak type (above/below)
 * @returns {string} Formatted streak text
 */
export function formatStreak(count, type = 'above') {
  if (count === 0) return 'No streak';
  if (count === 1) return `1 round ${type}`;
  return `${count} rounds ${type}`;
}

/**
 * Format RTP display
 * @param {number} observed - Observed RTP
 * @param {number} expected - Expected RTP
 * @returns {object} Formatted RTP object with value, deviation, and color
 */
export function formatRTPComparison(observed, expected = GAME_CONFIG.rtp) {
  const deviation = observed - expected;
  const deviationStr = deviation >= 0 ? `+${deviation.toFixed(2)}%` : `${deviation.toFixed(2)}%`;

  let color = 'text-white';
  if (deviation > 1) color = 'text-green-400';
  else if (deviation < -1) color = 'text-busta-400';

  return {
    observed: `${observed.toFixed(2)}%`,
    expected: `${expected.toFixed(2)}%`,
    deviation: deviationStr,
    color
  };
}

/**
 * Get bust/multiplier description
 * @param {number} multiplier - The multiplier value
 * @returns {string} Description text
 */
export function getBustDescription(multiplier) {
  if (multiplier >= 100000) return 'ULTRA MEGA BUST!';
  if (multiplier >= 10000) return 'INSANE BUST!';
  if (multiplier >= 1000) return 'MEGA BUST!';
  if (multiplier >= 100) return 'Legendary Bust!';
  if (multiplier >= 50) return 'Epic Bust!';
  if (multiplier >= 10) return 'Great Bust';
  if (multiplier >= 5) return 'Good Bust';
  if (multiplier >= 2) return 'Normal Bust';
  if (multiplier >= 1.5) return 'Low Bust';
  return 'Early Bust';
}

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export function truncateText(text, maxLength = 20) {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Format duration in ms to readable string
 * @param {number} ms - Duration in milliseconds
 * @returns {string} Formatted duration
 */
export function formatDuration(ms) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

export default {
  formatMultiplier,
  formatNumber,
  formatPercentage,
  formatRelativeTime,
  formatDateTime,
  formatTime,
  getMultiplierColorClass,
  getMultiplierColor,
  formatRoundId,
  formatStreak,
  formatRTPComparison,
  getBustDescription,
  truncateText,
  formatDuration
};
