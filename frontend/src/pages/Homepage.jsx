import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockReviews, getTopRatedReviews, getLatestReviews, mockCategories, mockTags } from '../data/mock';
import { Star, TrendingUp, Clock, Filter, Search, Sparkles, Zap, Heart, Crown, Rocket, Gem, ArrowRight } from 'lucide-react';

const Homepage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const topRated = getTopRatedReviews();
  const latestReviews = getLatestReviews();

  const filterReviews = (filter) => {
    if (filter === 'all') return mockReviews;
    if (filter === 'nsfw') return mockReviews.filter(r => r.tags.includes('NSFW'));
    if (filter === 'free') return mockReviews.filter(r => r.price.toLowerCase().includes('free'));
    if (filter === 'premium') return mockReviews.filter(r => !r.price.toLowerCase().includes('free'));
    return mockReviews;
  };

  const ReviewCard = ({ review, showBadge = false, index = 0 }) => (
    <div 
      className={`scroll-animate group hover-glow-purple transition-all duration-500 ${index % 2 === 0 ? 'animate-fadeInLeft' : 'animate-fadeInRight'}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 hover:border-neon-purple/50 card-shadow card-hover-shadow transition-all duration-500 rounded-2xl overflow-hidden group-hover:scale-[1.02] relative">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <CardHeader className="pb-4 relative z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-purple-cyan rounded-xl flex items-center justify-center glow-purple group-hover:glow-cyan transition-all duration-300">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-black text-xl text-white group-hover:text-gradient-neon transition-all duration-300">
                    {review.name}
                  </h3>
                  {showBadge && review.isTopRated && (
                    <Badge className="bg-gradient-purple-pink text-white text-xs font-bold px-3 py-1 rounded-full glow-pink">
                      <Crown className="w-3 h-3 mr-1" />
                      Top Rated
                    </Badge>
                  )}
                </div>
              </div>
              <p className="text-sm text-white/70 mb-4 group-hover:text-white/90 transition-colors leading-relaxed">
                {review.shortDescription}
              </p>
            </div>
            <div className="text-right ml-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(review.rating) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bold text-lg text-gradient-cyan-pink">{review.rating}</span>
              </div>
              <div className="text-sm font-bold text-neon-cyan bg-neon-cyan/20 px-3 py-1 rounded-full">
                {review.price}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0 relative z-10">
          <div className="flex flex-wrap gap-2 mb-6">
            {review.tags.slice(0, 3).map((tag, index) => (
              <Badge
                key={index}
                className="text-xs bg-white/10 text-white/80 hover:bg-neon-purple/30 hover:text-white transition-all duration-300 cursor-pointer border border-white/20 hover:border-neon-purple/50"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <Link to={`/${review.slug}`}>
            <button className="w-full btn-premium group">
              <Rocket className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
              Read Full Review
              <ArrowRight className="w-4 h-4 ml-auto group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-pink/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center scroll-animate">
          <div className="flex items-center justify-center gap-4 mb-8 animate-fadeInUp">
            <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center animate-glow-rotate">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div className="w-16 h-16 bg-gradient-cyan-pink rounded-2xl flex items-center justify-center animate-pulse-neon" style={{ animationDelay: '0.5s' }}>
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div className="w-16 h-16 bg-gradient-purple-pink rounded-2xl flex items-center justify-center animate-glow-rotate" style={{ animationDelay: '1s' }}>
              <Gem className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-6 text-gradient-neon leading-none animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            AI Reviews
          </h1>
          
          <div className="text-2xl md:text-3xl font-bold text-neon-cyan mb-4 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            Premium AI Companion Guide
          </div>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            Your trusted source for <span className="text-gradient-purple-cyan font-bold">honest reviews</span> of AI companions, 
            dating apps, and chatbot platforms. Find your perfect AI partner with our comprehensive guides.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
            <button 
              onClick={() => {
                const topRatedSection = document.querySelector('[value="top-rated"]');
                if (topRatedSection) {
                  topRatedSection.click();
                  setTimeout(() => {
                    document.querySelector('.scroll-animate')?.scrollIntoView({ behavior: 'smooth' });
                  }, 300);
                }
              }}
              className="btn-premium text-lg px-10 py-4 group"
            >
              <TrendingUp className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
              Browse Top Reviews
            </button>
            <button 
              onClick={() => {
                const filterSection = document.querySelector('[data-filter-section]');
                if (filterSection) {
                  filterSection.scrollIntoView({ behavior: 'smooth' });
                  // Focus on search functionality
                  setTimeout(() => {
                    setSelectedFilter('all');
                  }, 500);
                }
              }}
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-10 py-4 text-lg font-semibold border border-white/20 hover:border-neon-cyan/50 rounded-xl transition-all duration-300 hover-glow-cyan group"
            >
              <Search className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
              Find Your Match
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Filters */}
        <section className="mb-16 scroll-animate" data-filter-section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-gradient-purple-cyan rounded-xl flex items-center justify-center glow-purple">
              <Filter className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-4xl font-black text-gradient-purple-cyan">Quick Filters</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            {[
              { id: 'all', label: 'All Reviews', icon: '🔍', gradient: 'bg-gradient-neon' },
              { id: 'nsfw', label: 'NSFW Content', icon: '🔞', gradient: 'bg-gradient-purple-pink' },
              { id: 'free', label: 'Free Options', icon: '💚', gradient: 'bg-gradient-cyan-pink' },
              { id: 'premium', label: 'Premium Features', icon: '⭐', gradient: 'bg-gradient-purple-cyan' }
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => {
                  setSelectedFilter(filter.id);
                  // Scroll to "all" tab content
                  setTimeout(() => {
                    const allTab = document.querySelector('[value="all"]');
                    if (allTab) {
                      allTab.click();
                      setTimeout(() => {
                        document.querySelector('[data-content="all"]')?.scrollIntoView({ behavior: 'smooth' });
                      }, 300);
                    }
                  }, 100);
                }}
                className={`${
                  selectedFilter === filter.id 
                    ? `${filter.gradient} text-white glow-purple transform scale-105` 
                    : 'bg-white/10 text-white/80 hover:bg-white/20 hover-glow-cyan hover:scale-105'
                } px-6 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-md border border-white/20 hover:border-neon-purple/50 cursor-pointer`}
              >
                <span className="mr-3 text-lg">{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>
        </section>

        {/* Main Content Tabs */}
        <Tabs defaultValue="top-rated" className="space-y-12">
          <div className="flex justify-center">
            <TabsList className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/20 rounded-2xl p-2">
              <TabsTrigger 
                value="top-rated" 
                className="flex items-center gap-3 px-6 py-3 rounded-xl font-semibold data-[state=active]:bg-gradient-purple-cyan data-[state=active]:text-white data-[state=active]:glow-purple transition-all duration-300"
              >
                <Crown className="w-5 h-5" />
                Top Rated
              </TabsTrigger>
              <TabsTrigger 
                value="latest" 
                className="flex items-center gap-3 px-6 py-3 rounded-xl font-semibold data-[state=active]:bg-gradient-cyan-pink data-[state=active]:text-white data-[state=active]:glow-cyan transition-all duration-300"
              >
                <Clock className="w-5 h-5" />
                Latest
              </TabsTrigger>
              <TabsTrigger 
                value="all" 
                className="flex items-center gap-3 px-6 py-3 rounded-xl font-semibold data-[state=active]:bg-gradient-purple-pink data-[state=active]:text-white data-[state=active]:glow-pink transition-all duration-300"
              >
                <TrendingUp className="w-5 h-5" />
                All Reviews
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="top-rated" className="space-y-8">
            <div className="text-center mb-12 scroll-animate">
              <h2 className="text-5xl font-black text-gradient-neon mb-4">
                🏆 Top Rated AI Companions
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                These platforms have earned the highest ratings from our expert reviewers and user community.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {topRated.map((review, index) => (
                <ReviewCard key={review.id} review={review} showBadge={true} index={index} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="latest" className="space-y-8">
            <div className="text-center mb-12 scroll-animate">
              <h2 className="text-5xl font-black text-gradient-cyan-pink mb-4">
                🆕 Latest Reviews
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                Stay updated with our newest reviews and platform discoveries.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {latestReviews.map((review, index) => (
                <ReviewCard key={review.id} review={review} index={index} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all" className="space-y-8" data-content="all">
            <div className="text-center mb-12 scroll-animate">
              <h2 className="text-5xl font-black text-gradient-purple-pink mb-4">
                📱 All AI Platforms
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                Browse our complete collection of AI companion and dating app reviews.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filterReviews(selectedFilter).map((review, index) => (
                <ReviewCard key={review.id} review={review} index={index} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Categories Section */}
        <section className="mt-20 scroll-animate">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-gradient-neon mb-4">
              Browse by Category
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Find exactly what you're looking for with our organized categories.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mockCategories.map((category, index) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="group p-8 bg-dark-bg-secondary/50 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-neon-purple/50 transition-all duration-500 hover-glow-purple hover:scale-105 scroll-animate relative overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-gradient-purple-cyan rounded-2xl flex items-center justify-center glow-purple group-hover:glow-cyan transition-all duration-300 group-hover:rotate-12">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black text-gradient-cyan-pink group-hover:scale-110 transition-transform duration-300">
                        {category.count}
                      </div>
                      <div className="text-sm text-white/60 group-hover:text-white/80 transition-colors">reviews</div>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-gradient-neon transition-all duration-300 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors mb-4">
                    Discover the best platforms in this category
                  </p>
                  <div className="flex items-center justify-end">
                    <ArrowRight className="w-6 h-6 text-white/40 group-hover:text-neon-purple group-hover:translate-x-2 transition-all duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-20 text-center py-16 px-8 bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/10 rounded-3xl border border-white/10 backdrop-blur-xl scroll-animate">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-black text-gradient-neon mb-6">
              Ready to Find Your AI Companion?
            </h2>
            <p className="text-xl text-white/80 mb-10 leading-relaxed">
              Start your journey into AI dating and companionship with our expertly curated reviews and guides.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/reviews">
                <button className="btn-premium text-lg px-10 py-4 group">
                  <Sparkles className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-500" />
                  Browse All Reviews
                </button>
              </Link>
              <Link to="/guides">
                <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-10 py-4 text-lg font-semibold border border-white/20 hover:border-neon-cyan/50 rounded-xl transition-all duration-300 hover-glow-cyan group">
                  <Gem className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                  Read Our Guides
                </button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Homepage;