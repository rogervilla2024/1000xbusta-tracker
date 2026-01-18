/**
 * 1000x Busta Game Configuration
 * Provider: Gaming Corps
 */

export const GAME_CONFIG = {
  // Stats Page Config
  gameId: '1000xbusta',
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8015',

  // Game Identity
  name: '1000x Busta',
  shortName: 'Busta',
  provider: 'Gaming Corps',
  providerUrl: 'https://gamingcorps.com',

  // Domain & Branding
  domain: '1000xbustatracker.com',
  siteName: '1000x Busta Tracker',
  tagline: 'Track Mega Busts & Extreme Multipliers',

  // Game Statistics
  rtp: 96.00, // 96% RTP
  houseEdge: 4.00, // 4% house edge
  maxMultiplier: 1000000, // 1,000,000x - highest in market!
  minMultiplier: 1.00,

  // Special Features
  megaBustThreshold: 1000, // Mega Bust bonus triggers at 1000x+
  features: {
    megaBust: {
      name: 'Mega Bust',
      description: 'Special bonus event at 1000x and above',
      threshold: 1000,
      color: 'gold'
    }
  },

  // Theme Colors
  theme: {
    primary: '#dc2626', // Bold red
    secondary: '#fbbf24', // Gold accent
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f1f5f9',
    textMuted: '#94a3b8'
  },

  // API Configuration
  api: {
    baseUrl: '/api',
    wsUrl: '/ws',
    endpoints: {
      history: '/history',
      stats: '/stats',
      live: '/live',
      megaBusts: '/mega-busts'
    }
  },

  // Multiplier Tier Classifications
  multiplierTiers: [
    { name: 'Bust', min: 1.00, max: 1.50, color: 'text-dark-400', class: 'multiplier-low' },
    { name: 'Low', min: 1.50, max: 2.00, color: 'text-white', class: 'multiplier-normal' },
    { name: 'Normal', min: 2.00, max: 5.00, color: 'text-green-400', class: 'multiplier-good' },
    { name: 'Good', min: 5.00, max: 10.00, color: 'text-blue-400', class: 'multiplier-great' },
    { name: 'Great', min: 10.00, max: 50.00, color: 'text-purple-400', class: 'multiplier-amazing' },
    { name: 'Epic', min: 50.00, max: 100.00, color: 'text-gold-400', class: 'multiplier-epic' },
    { name: 'Legendary', min: 100.00, max: 1000.00, color: 'text-busta-500', class: 'multiplier-legendary' },
    { name: 'MEGA BUST', min: 1000.00, max: Infinity, color: 'text-gold-300', class: 'multiplier-mega' }
  ],

  // Quick Stats Thresholds
  quickStats: {
    above2x: 2.00,
    above5x: 5.00,
    above10x: 10.00,
    above100x: 100.00,
    above1000x: 1000.00, // Mega Bust
    above10000x: 10000.00
  },

  // Display Settings
  display: {
    historyLimit: 100,
    liveLimit: 20,
    chartLimit: 50,
    refreshInterval: 1000,
    decimalPlaces: 2,
    megaBustDecimalPlaces: 0
  },

  // Contact Information
  contact: {
    general: 'contact@1000xbustatracker.com',
    business: 'business@1000xbustatracker.com',
    legal: 'legal@1000xbustatracker.com',
    privacy: 'privacy@1000xbustatracker.com'
  },

  // Responsible Gambling Resources
  responsibleGambling: {
    hotlines: [
      { name: 'National Problem Gambling Helpline', number: '1-800-522-4700', country: 'US' },
      { name: 'GamCare', number: '0808-8020-133', country: 'UK' },
      { name: 'Gambling Help Online', url: 'https://www.gamblinghelponline.org.au', country: 'AU' }
    ],
    resources: [
      { name: 'Gamblers Anonymous', url: 'https://www.gamblersanonymous.org' },
      { name: 'BeGambleAware', url: 'https://www.begambleaware.org' },
      { name: 'GamCare', url: 'https://www.gamcare.org.uk' },
      { name: 'Gambling Therapy', url: 'https://www.gamblingtherapy.org' }
    ],
    warnings: [
      'Gambling can be addictive. Play responsibly.',
      'Never gamble more than you can afford to lose.',
      'Past results do not predict future outcomes.',
      'The house always has an edge - the RTP is 96%.',
      'Set limits and stick to them.',
      'Take regular breaks from gambling.'
    ]
  },

  // Legal Disclaimers
  disclaimers: {
    affiliation: 'This website is NOT affiliated with, endorsed by, or connected to Gaming Corps in any way. This is an independent statistics tracking service.',
    trademark: '1000x Busta is a trademark of Gaming Corps. All rights reserved.',
    accuracy: 'Statistics are provided for informational purposes only. We do not guarantee the accuracy of the data.',
    gambling: 'This website does not provide gambling services. We are a statistics and analytics platform only.',
    prediction: 'IMPORTANT: Past results do NOT predict future outcomes. Each round is independent and random.'
  }
};

/**
 * Get multiplier tier information
 */
export function getMultiplierTier(multiplier) {
  const tier = GAME_CONFIG.multiplierTiers.find(
    t => multiplier >= t.min && multiplier < t.max
  );
  return tier || GAME_CONFIG.multiplierTiers[0];
}

/**
 * Check if multiplier qualifies as Mega Bust
 */
export function isMegaBust(multiplier) {
  return multiplier >= GAME_CONFIG.megaBustThreshold;
}

/**
 * Format multiplier for display
 */
export function formatMultiplier(value) {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(2)}M`;
  }
  if (value >= 10000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(2)}K`;
  }
  return value.toFixed(GAME_CONFIG.display.decimalPlaces);
}

/**
 * Get tier class for styling
 */
export function getMultiplierClass(multiplier) {
  const tier = getMultiplierTier(multiplier);
  return tier.class;
}

export default GAME_CONFIG;
