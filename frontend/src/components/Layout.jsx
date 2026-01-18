import React, { useState } from 'react';
import { Footer } from '../../../../shared-core/components/footer/Footer'
import { Outlet, Link } from 'react-router-dom';
import { GAME_CONFIG } from '../config/gameConfig';
import { SchemaMarkup } from '../../../../shared-core/components/SchemaMarkup'
import {
  Activity,
  BarChart3,
  Menu,
  X,
  AlertTriangle,
  ExternalLink,
  Zap,
  Shield,
  HelpCircle,
  Mail
} from 'lucide-react';


// Game configuration for SEO
const GAME_SEO = {
  name: '1000x Busta',
  provider: 'Gaming Corps',
  rtp: 96,
  domain: '1000xbustatracker.com',
  maxMultiplier: '1,000,000x',
  description: 'Real-time 1000x Busta statistics tracker with live multiplier data, RTP analysis, and historical patterns.'
}

function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Schema.org SEO Markup */}
      <SchemaMarkup game={GAME_SEO} />

      {/* Responsible Gambling Banner */}
      <div className="bg-busta-900/80 border-b border-busta-700/50 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm text-busta-200">
          <AlertTriangle className="w-4 h-4 text-gold-400 flex-shrink-0" />
          <span>Gambling can be addictive. Play responsibly. 18+ only.</span>
          <a
            href="https://www.begambleaware.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-400 hover:text-gold-300 underline flex items-center gap-1"
          >
            Get Help <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="bg-dark-900/90 backdrop-blur-md border-b border-dark-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-busta-gradient rounded-lg flex items-center justify-center glow-red group-hover:animate-pulse-red transition-all">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold-400 rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="font-display text-xl text-white group-hover:text-gradient-mega transition-all">
                  1000x Busta
                </h1>
                <p className="text-xs text-dark-400">Tracker</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors"
              >
                <Activity className="w-4 h-4" />
                Live Stats
              </Link>
              <a
                href="#mega-busts"
                className="flex items-center gap-2 text-dark-300 hover:text-gold-400 transition-colors"
              >
                <Zap className="w-4 h-4" />
                Mega Busts
              </a>
              <a
                href="#history"
                className="flex items-center gap-2 text-dark-300 hover:text-white transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                History
              </a>
            </nav>

            {/* Live Indicator & Mobile Menu */}
            <div className="flex items-center gap-4">
              <div className="live-indicator">
                <span className="live-dot" />
                <span className="text-sm font-medium text-white">LIVE</span>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-dark-400 hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-dark-700 animate-slide-down">
            <nav className="px-4 py-4 space-y-3">
              <Link
                to="/"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-dark-300 hover:text-white hover:bg-dark-800 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Activity className="w-5 h-5" />
                Live Statistics
              </Link>
              <a
                href="#mega-busts"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-dark-300 hover:text-gold-400 hover:bg-dark-800 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Zap className="w-5 h-5" />
                Mega Busts
              </a>
              <a
                href="#history"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-dark-300 hover:text-white hover:bg-dark-800 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <BarChart3 className="w-5 h-5" />
                Game History
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer
        gameName="1000x Busta"
        gameEmoji="💰"
        domain="1000xbustatracker.com"
        primaryColor="#10b981"
        botUsername="BustaTrackerBot"
        rtp={96}
        provider="Gaming Corps"
      />
    </div>
  );
}

export default Layout;
