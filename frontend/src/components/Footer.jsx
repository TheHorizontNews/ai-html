import React from 'react';
import { Link } from 'react-router-dom';
import { mockReviews, mockTags } from '../data/mock';
import { Heart, Mail, MessageCircle, Sparkles, Gem, Crown } from 'lucide-react';

const Footer = () => {
  const topReviews = mockReviews.filter(r => r.isTopRated).slice(0, 6);
  const popularTags = mockTags.slice(0, 12);

  return (
    <footer className="bg-dark-bg-secondary/80 backdrop-blur-xl border-t border-white/10 relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-neon-purple/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1 scroll-animate">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-neon rounded-2xl flex items-center justify-center glow-purple">
                  <span className="text-white font-black text-lg">AI</span>
                </div>
                <div className="absolute -inset-1 bg-gradient-neon rounded-2xl blur opacity-30"></div>
              </div>
              <div>
                <span className="text-2xl font-black text-gradient-neon block">
                  AI Reviews
                </span>
                <span className="text-sm text-neon-cyan font-semibold -mt-1 block">
                  Premium Guide
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              Your trusted source for honest AI companion reviews. We test and review the latest AI dating apps, 
              chatbots, and virtual girlfriend platforms with expert analysis.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center hover:bg-gradient-purple-cyan hover-glow-purple transition-all duration-300 border border-white/20 hover:border-neon-purple/50"
              >
                <MessageCircle className="h-5 w-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center hover:bg-gradient-cyan-pink hover-glow-cyan transition-all duration-300 border border-white/20 hover:border-neon-cyan/50"
              >
                <Mail className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="scroll-animate">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-purple-cyan rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gradient-purple-cyan uppercase tracking-wider">
                Quick Links
              </h3>
            </div>
            <ul className="space-y-4">
              <li>
                <Link 
                  to="/" 
                  className="text-white/70 hover:text-neon-purple transition-all duration-300 text-sm font-medium hover:translate-x-1 inline-block"
                >
                  Homepage
                </Link>
              </li>
              <li>
                <Link 
                  to="/reviews" 
                  className="text-white/70 hover:text-neon-cyan transition-all duration-300 text-sm font-medium hover:translate-x-1 inline-block"
                >
                  All Reviews
                </Link>
              </li>
              <li>
                <Link 
                  to="/comparisons" 
                  className="text-white/70 hover:text-neon-pink transition-all duration-300 text-sm font-medium hover:translate-x-1 inline-block"
                >
                  Comparisons
                </Link>
              </li>
              <li>
                <Link 
                  to="/guides" 
                  className="text-white/70 hover:text-neon-violet transition-all duration-300 text-sm font-medium hover:translate-x-1 inline-block"
                >
                  Guides & Tips
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-white/70 hover:text-neon-purple transition-all duration-300 text-sm font-medium hover:translate-x-1 inline-block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-white/70 hover:text-neon-cyan transition-all duration-300 text-sm font-medium hover:translate-x-1 inline-block"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Reviews */}
          <div className="scroll-animate">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-cyan-pink rounded-lg flex items-center justify-center">
                <Crown className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gradient-cyan-pink uppercase tracking-wider">
                Top Reviews
              </h3>
            </div>
            <ul className="space-y-4">
              {topReviews.map((review) => (
                <li key={review.id}>
                  <Link 
                    to={`/${review.slug}`} 
                    className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all duration-300 hover:translate-x-1 border border-transparent hover:border-white/20"
                  >
                    <div>
                      <span className="text-sm font-semibold text-white group-hover:text-neon-purple transition-colors">
                        {review.name}
                      </span>
                      <div className="text-xs text-white/50 group-hover:text-white/70 transition-colors">
                        {review.category}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-neon-cyan bg-neon-cyan/20 px-2 py-1 rounded-full">
                        {review.rating}★
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tags */}
          <div className="scroll-animate">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-purple-pink rounded-lg flex items-center justify-center">
                <Gem className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gradient-purple-pink uppercase tracking-wider">
                Popular Tags
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {popularTags.map((tag, index) => (
                <Link
                  key={index}
                  to={`/tag/${tag.toLowerCase().replace(' ', '-')}`}
                  className="inline-block px-3 py-2 text-xs bg-white/10 backdrop-blur-md text-white/80 rounded-lg hover:bg-gradient-neon hover:text-white transition-all duration-300 border border-white/20 hover:border-transparent hover:glow-purple hover:scale-105 font-medium"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-white/10 scroll-animate">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-white/50 mb-6 md:mb-0 flex items-center">
              © 2025 AI Reviews. All rights reserved. Built with{' '}
              <Heart className="inline h-4 w-4 text-neon-pink mx-2 animate-pulse" />
              for the AI community.
            </div>
            <div className="flex items-center space-x-8 text-sm">
              <Link 
                to="/privacy" 
                className="text-white/50 hover:text-neon-purple transition-all duration-300 font-medium hover:translate-x-1"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms" 
                className="text-white/50 hover:text-neon-cyan transition-all duration-300 font-medium hover:translate-x-1"
              >
                Terms of Service
              </Link>
              <Link 
                to="/sitemap" 
                className="text-white/50 hover:text-neon-pink transition-all duration-300 font-medium hover:translate-x-1"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>

        {/* Premium Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-neon rounded-full glow-purple">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
            <span className="text-white font-bold text-sm">Premium AI Review Platform</span>
            <Crown className="w-4 h-4 text-white animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;