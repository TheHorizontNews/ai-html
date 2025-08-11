import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockReviews, getTopRatedReviews, getLatestReviews, mockCategories, mockTags } from '../data/mock';
import { Star, TrendingUp, Clock, Filter, Search, Sparkles, Zap, Heart } from 'lucide-react';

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

  const ReviewCard = ({ review, showBadge = false }) => (
    <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-neon-green/30 bg-white dark:bg-gray-800">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-neon-green transition-colors">
                {review.name}
              </h3>
              {showBadge && review.isTopRated && (
                <Badge className="bg-gradient-to-r from-neon-green to-electric-blue text-white text-xs">
                  <Star className="w-3 h-3 mr-1" />
                  Top Rated
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {review.shortDescription}
            </p>
          </div>
          <div className="text-right ml-4">
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="font-semibold text-gray-900 dark:text-white">{review.rating}</span>
            </div>
            <div className="text-sm font-medium text-electric-blue">{review.price}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-1 mb-4">
          {review.tags.slice(0, 3).map((tag, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="text-xs hover:bg-electric-blue hover:text-white transition-colors cursor-pointer"
            >
              {tag}
            </Badge>
          ))}
        </div>
        <Link to={`/${review.slug}`}>
          <Button className="w-full bg-gradient-to-r from-neon-green to-electric-blue hover:from-neon-green/80 hover:to-electric-blue/80 text-white font-medium transition-all duration-300">
            Read Full Review
          </Button>
        </Link>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-green/5 to-electric-blue/5 dark:from-neon-green/10 dark:to-electric-blue/10" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-8 h-8 text-neon-green" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 dark:from-white dark:via-gray-100 dark:to-gray-200 bg-clip-text text-transparent">
              AI Reviews
            </h1>
            <Zap className="w-8 h-8 text-electric-blue" />
          </div>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your trusted source for <span className="text-neon-green font-semibold">honest reviews</span> of AI companions, 
            dating apps, and chatbot platforms. Find your perfect AI partner with our comprehensive guides.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-neon-green to-electric-blue hover:from-neon-green/80 hover:to-electric-blue/80 text-white px-8 py-3 text-lg font-medium">
              <TrendingUp className="w-5 h-5 mr-2" />
              Browse Top Reviews
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-gray-300 hover:border-neon-green text-gray-700 dark:text-gray-200 px-8 py-3 text-lg font-medium">
              <Search className="w-5 h-5 mr-2" />
              Find Your Match
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Filters */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <Filter className="w-5 h-5 text-gray-500" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Quick Filters</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'all', label: 'All Reviews', icon: '🔍' },
              { id: 'nsfw', label: 'NSFW Content', icon: '🔞' },
              { id: 'free', label: 'Free Options', icon: '💚' },
              { id: 'premium', label: 'Premium Features', icon: '⭐' }
            ].map((filter) => (
              <Button
                key={filter.id}
                variant={selectedFilter === filter.id ? 'default' : 'outline'}
                onClick={() => setSelectedFilter(filter.id)}
                className={`${
                  selectedFilter === filter.id 
                    ? 'bg-gradient-to-r from-neon-green to-electric-blue text-white' 
                    : 'hover:border-neon-green hover:text-neon-green'
                } transition-all duration-300`}
              >
                <span className="mr-2">{filter.icon}</span>
                {filter.label}
              </Button>
            ))}
          </div>
        </section>

        {/* Main Content Tabs */}
        <Tabs defaultValue="top-rated" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="top-rated" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Top Rated
            </TabsTrigger>
            <TabsTrigger value="latest" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Latest
            </TabsTrigger>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              All Reviews
            </TabsTrigger>
          </TabsList>

          <TabsContent value="top-rated" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                🏆 Top Rated AI Companions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                These platforms have earned the highest ratings from our expert reviewers and user community.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {topRated.map((review) => (
                <ReviewCard key={review.id} review={review} showBadge={true} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="latest" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                🆕 Latest Reviews
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Stay updated with our newest reviews and platform discoveries.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latestReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                📱 All AI Platforms
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Browse our complete collection of AI companion and dating app reviews.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filterReviews(selectedFilter).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Categories Section */}
        <section className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Browse by Category
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Find exactly what you're looking for with our organized categories.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockCategories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="group p-6 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-neon-green/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-neon-green transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {category.count} reviews
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-neon-green/10 to-electric-blue/10 rounded-lg flex items-center justify-center group-hover:from-neon-green/20 group-hover:to-electric-blue/20 transition-colors">
                    <Heart className="w-6 h-6 text-neon-green" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center py-12 px-6 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Find Your AI Companion?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
            Start your journey into AI dating and companionship with our expertly curated reviews and guides.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reviews">
              <Button size="lg" className="bg-gradient-to-r from-neon-green to-electric-blue hover:from-neon-green/80 hover:to-electric-blue/80 text-white px-8 py-3 text-lg font-medium">
                Browse All Reviews
              </Button>
            </Link>
            <Link to="/guides">
              <Button size="lg" variant="outline" className="border-2 border-gray-400 hover:border-electric-blue text-gray-700 dark:text-gray-200 px-8 py-3 text-lg font-medium">
                Read Our Guides
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Homepage;