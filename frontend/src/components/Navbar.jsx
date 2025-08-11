import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger
} from './ui/navigation-menu';
import { mockReviews, mockComparisons } from '../data/mock';
import { Moon, Sun, Search, Menu, X, Sparkles, ArrowRight } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const topReviews = mockReviews.filter(r => r.isTopRated).slice(0, 8);
  const allComparisons = mockComparisons.slice(0, 6);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-neon rounded-xl flex items-center justify-center shadow-lg glow-purple transition-all duration-300 group-hover:glow-cyan">
                <span className="text-white font-bold text-lg">AI</span>
              </div>
              <div className="absolute -inset-1 bg-gradient-neon rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-gradient-neon">
                AI Reviews
              </span>
              <span className="text-xs text-neon-cyan font-medium -mt-1">
                Premium Guide
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                {/* Reviews Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-white/90 hover:text-neon-purple transition-colors font-semibold text-sm uppercase tracking-wide">
                    Reviews
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-4 p-8 w-[450px] lg:w-[600px] lg:grid-cols-2 bg-dark-bg-secondary/95 backdrop-blur-xl border border-white/10 rounded-xl">
                      <div>
                        <h4 className="text-xl font-bold text-gradient-purple-cyan mb-4 flex items-center">
                          <Sparkles className="w-5 h-5 mr-2 text-neon-purple" />
                          Top Rated
                        </h4>
                        {topReviews.slice(0, 4).map((review) => (
                          <Link
                            key={review.id}
                            to={`/${review.slug}`}
                            className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group hover-glow-purple"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-white group-hover:text-neon-purple transition-colors">
                                {review.name}
                              </span>
                              <span className="text-xs text-neon-cyan font-bold bg-neon-cyan/20 px-2 py-1 rounded-full">
                                {review.rating}★
                              </span>
                            </div>
                            <p className="text-xs text-white/60 mt-1 group-hover:text-white/80 transition-colors">
                              {review.category}
                            </p>
                          </Link>
                        ))}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gradient-cyan-pink mb-4">
                          Categories
                        </h4>
                        <div className="space-y-2">
                          <Link to="/category/ai-girlfriend" className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group hover-glow-cyan">
                            <span className="text-sm font-semibold text-white group-hover:text-neon-cyan transition-colors">AI Girlfriend Apps</span>
                            <p className="text-xs text-white/60 mt-1">Premium companions</p>
                          </Link>
                          <Link to="/category/ai-companion" className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group hover-glow-pink">
                            <span className="text-sm font-semibold text-white group-hover:text-neon-pink transition-colors">AI Companions</span>
                            <p className="text-xs text-white/60 mt-1">Emotional support</p>
                          </Link>
                          <Link to="/category/nsfw" className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group hover-glow-purple">
                            <span className="text-sm font-semibold text-white group-hover:text-neon-purple transition-colors">NSFW Platforms</span>
                            <p className="text-xs text-white/60 mt-1">Adult content</p>
                          </Link>
                          <Link to="/reviews" className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 mt-4 border-t border-white/10 pt-4 group">
                            <span className="text-sm font-bold text-gradient-neon flex items-center">
                              View All Reviews 
                              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Comparisons Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-white/90 hover:text-neon-cyan transition-colors font-semibold text-sm uppercase tracking-wide">
                    Comparisons
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-4 p-8 w-[350px] bg-dark-bg-secondary/95 backdrop-blur-xl border border-white/10 rounded-xl">
                      <h4 className="text-xl font-bold text-gradient-cyan-pink mb-4">
                        Popular Comparisons
                      </h4>
                      {allComparisons.map((comparison) => (
                        <Link
                          key={comparison.id}
                          to={`/${comparison.slug}`}
                          className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group hover-glow-cyan"
                        >
                          <span className="text-sm font-semibold text-white group-hover:text-neon-cyan transition-colors">
                            {comparison.title}
                          </span>
                          <p className="text-xs text-white/60 mt-1">Head-to-head analysis</p>
                        </Link>
                      ))}
                      <Link to="/comparisons" className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 mt-2 border-t border-white/10 pt-4 group">
                        <span className="text-sm font-bold text-gradient-neon flex items-center">
                          View All Comparisons 
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Direct Links */}
                <Link
                  to="/guides"
                  className={`text-white/90 hover:text-neon-pink transition-colors font-semibold text-sm uppercase tracking-wide relative group ${
                    isActive('/guides') ? 'text-neon-pink' : ''
                  }`}
                >
                  Guides
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-purple-pink transition-all duration-300 group-hover:w-full"></span>
                </Link>
                <Link
                  to="/about"
                  className={`text-white/90 hover:text-neon-violet transition-colors font-semibold text-sm uppercase tracking-wide relative group ${
                    isActive('/about') ? 'text-neon-violet' : ''
                  }`}
                >
                  About
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-purple-cyan transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Search and Theme Toggle */}
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white/70 hover:text-neon-cyan hover:bg-white/5 border border-white/20 hover:border-neon-cyan/50 rounded-xl transition-all duration-300"
              >
                <Search className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className="text-white/70 hover:text-neon-purple hover:bg-white/5 border border-white/20 hover:border-neon-purple/50 rounded-xl transition-all duration-300"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="text-white/70 hover:text-neon-purple hover:bg-white/5 rounded-xl"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white/70 hover:text-neon-cyan hover:bg-white/5 rounded-xl"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-4 pb-6 space-y-2 glass-dark border-t border-white/10">
              <Link
                to="/reviews"
                className="block px-4 py-3 text-base font-semibold text-white/90 hover:text-neon-purple hover:bg-white/5 rounded-xl transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                All Reviews
              </Link>
              <Link
                to="/comparisons"
                className="block px-4 py-3 text-base font-semibold text-white/90 hover:text-neon-cyan hover:bg-white/5 rounded-xl transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Comparisons
              </Link>
              <Link
                to="/guides"
                className="block px-4 py-3 text-base font-semibold text-white/90 hover:text-neon-pink hover:bg-white/5 rounded-xl transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Guides
              </Link>
              <Link
                to="/about"
                className="block px-4 py-3 text-base font-semibold text-white/90 hover:text-neon-violet hover:bg-white/5 rounded-xl transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;