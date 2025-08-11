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
import { Moon, Sun, Search, Menu, X } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const topReviews = mockReviews.filter(r => r.isTopRated).slice(0, 8);
  const allComparisons = mockComparisons.slice(0, 6);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-neon-green to-electric-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              AI Reviews
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                {/* Reviews Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 dark:text-gray-200 hover:text-neon-green transition-colors">
                    Reviews
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[400px] lg:w-[500px] lg:grid-cols-2">
                      <div>
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                          Top Rated
                        </h4>
                        {topReviews.slice(0, 4).map((review) => (
                          <Link
                            key={review.id}
                            to={`/${review.slug}`}
                            className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-900 dark:text-white">
                                {review.name}
                              </span>
                              <span className="text-xs text-neon-green font-medium">
                                {review.rating}★
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {review.category}
                            </p>
                          </Link>
                        ))}
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                          Categories
                        </h4>
                        <div className="space-y-2">
                          <Link to="/category/ai-girlfriend" className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">AI Girlfriend Apps</span>
                          </Link>
                          <Link to="/category/ai-companion" className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">AI Companions</span>
                          </Link>
                          <Link to="/category/nsfw" className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">NSFW Platforms</span>
                          </Link>
                          <Link to="/reviews" className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <span className="text-sm font-medium text-electric-blue">View All Reviews →</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Comparisons Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-700 dark:text-gray-200 hover:text-electric-blue transition-colors">
                    Comparisons
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[300px]">
                      <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                        Popular Comparisons
                      </h4>
                      {allComparisons.map((comparison) => (
                        <Link
                          key={comparison.id}
                          to={`/${comparison.slug}`}
                          className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {comparison.title}
                          </span>
                        </Link>
                      ))}
                      <Link to="/comparisons" className="block p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors mt-2">
                        <span className="text-sm font-medium text-electric-blue">View All Comparisons →</span>
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Direct Links */}
                <Link
                  to="/guides"
                  className={`text-gray-700 dark:text-gray-200 hover:text-neon-green transition-colors ${
                    isActive('/guides') ? 'text-neon-green' : ''
                  }`}
                >
                  Guides
                </Link>
                <Link
                  to="/about"
                  className={`text-gray-700 dark:text-gray-200 hover:text-electric-blue transition-colors ${
                    isActive('/about') ? 'text-electric-blue' : ''
                  }`}
                >
                  About
                </Link>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Search and Theme Toggle */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                <Search className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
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
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
              <Link
                to="/reviews"
                className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-neon-green hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                All Reviews
              </Link>
              <Link
                to="/comparisons"
                className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-electric-blue hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Comparisons
              </Link>
              <Link
                to="/guides"
                className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-neon-green hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Guides
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-200 hover:text-electric-blue hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors"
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