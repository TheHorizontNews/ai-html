import React from 'react';
import { Link } from 'react-router-dom';
import { mockReviews, mockTags } from '../data/mock';
import { Heart, Mail, MessageCircle } from 'lucide-react';

const Footer = () => {
  const topReviews = mockReviews.filter(r => r.isTopRated).slice(0, 6);
  const popularTags = mockTags.slice(0, 12);

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-neon-green to-electric-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                AI Reviews
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Your trusted source for honest AI companion reviews. We test and review the latest AI dating apps, chatbots, and virtual girlfriend platforms.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-neon-green transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-electric-blue transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-gray-600 dark:text-gray-400 hover:text-neon-green transition-colors">
                  Homepage
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-sm text-gray-600 dark:text-gray-400 hover:text-neon-green transition-colors">
                  All Reviews
                </Link>
              </li>
              <li>
                <Link to="/comparisons" className="text-sm text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors">
                  Comparisons
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-sm text-gray-600 dark:text-gray-400 hover:text-neon-green transition-colors">
                  Guides & Tips
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-electric-blue transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-neon-green transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Reviews */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Top Reviews
            </h3>
            <ul className="space-y-3">
              {topReviews.map((review) => (
                <li key={review.id}>
                  <Link 
                    to={`/${review.slug}`} 
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-neon-green transition-colors flex items-center justify-between"
                  >
                    <span>{review.name}</span>
                    <span className="text-xs text-electric-blue font-medium">{review.rating}★</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tags */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Popular Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag, index) => (
                <Link
                  key={index}
                  to={`/tag/${tag.toLowerCase().replace(' ', '-')}`}
                  className="inline-block px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-neon-green hover:text-white transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4 md:mb-0">
              © 2025 AI Reviews. All rights reserved. Built with{' '}
              <Heart className="inline h-4 w-4 text-red-500 mx-1" />
              for the AI community.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link to="/privacy" className="text-gray-500 dark:text-gray-400 hover:text-neon-green transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-500 dark:text-gray-400 hover:text-electric-blue transition-colors">
                Terms of Service
              </Link>
              <Link to="/sitemap" className="text-gray-500 dark:text-gray-400 hover:text-neon-green transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;