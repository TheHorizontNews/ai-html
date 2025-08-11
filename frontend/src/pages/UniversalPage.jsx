import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockReviews, mockComparisons, mockGuides } from '../data/mock';
import { getPageBySlug } from '../data/allPages';
import { 
  Calendar,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Star,
  Heart,
  Sparkles,
  X,
  Crown,
  Gem
} from 'lucide-react';

const UniversalPage = () => {
  const { slug } = useParams();
  
  // First check existing mock data
  let pageData = null;
  let pageType = null;
  
  // Check reviews first
  const review = mockReviews.find(r => r.slug === slug);
  if (review) {
    pageData = review;
    pageType = 'review';
  }
  
  // Check comparisons
  if (!pageData) {
    const comparison = mockComparisons.find(c => c.slug === slug);
    if (comparison) {
      pageData = comparison;
      pageType = 'comparison';
    }
  }
  
  // Check guides
  if (!pageData) {
    const guide = mockGuides.find(g => g.slug === slug);
    if (guide) {
      pageData = guide;
      pageType = 'guide';
    }
  }
  
  // Check all pages data
  if (!pageData) {
    const allPageData = getPageBySlug(slug);
    if (allPageData) {
      pageData = {
        name: allPageData.name || allPageData.title.split(' – ')[0],
        title: allPageData.title,
        slug: allPageData.slug,
        description: `Comprehensive guide about ${allPageData.title}`,
        lastUpdated: '2025-01-15',
        category: allPageData.type === 'comparison' ? 'Comparison' : 'Guide'
      };
      pageType = allPageData.type;
    }
  }
  
  if (!pageData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg-primary">
        <div className="text-center p-8 bg-dark-bg-secondary/50 backdrop-blur-xl rounded-3xl border border-white/10 max-w-md">
          <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center mx-auto mb-6">
            <X className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gradient-neon mb-4">Page Not Found</h1>
          <p className="text-white/70 mb-6">Looking for: {slug}</p>
          <Link to="/">
            <button className="btn-premium">
              <ArrowRight className="w-4 h-4 mr-2" />
              Back to Homepage
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Render based on page type
  if (pageType === 'review') {
    // Import and render ReviewPage component directly
    const ReviewPage = require('./ReviewPage').default;
    return <ReviewPage />;
  }

  const getIcon = (type) => {
    switch (type) {
      case 'comparison': return <TrendingUp className="w-8 h-8 text-white" />;
      case 'guide': return <BookOpen className="w-8 h-8 text-white" />;
      default: return <Sparkles className="w-8 h-8 text-white" />;
    }
  };

  const getBreadcrumbParent = (type) => {
    switch (type) {
      case 'comparison': return { name: 'Comparisons', path: '/comparisons' };
      case 'guide': return { name: 'Guides', path: '/guides' };
      default: return { name: 'Reviews', path: '/reviews' };
    }
  };

  const breadcrumbParent = getBreadcrumbParent(pageType);

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-3 text-sm text-white/60 mb-12">
          <Link to="/" className="hover:text-neon-purple transition-colors font-medium">Home</Link>
          <span>/</span>
          <Link to={breadcrumbParent.path} className="hover:text-neon-cyan transition-colors font-medium">
            {breadcrumbParent.name}
          </Link>
          <span>/</span>
          <span className="text-gradient-neon font-semibold">
            {pageData.name || pageData.title.split(' – ')[0]}
          </span>
        </nav>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center animate-pulse-neon">
              {getIcon(pageType)}
            </div>
          </div>
          
          {pageData.category && (
            <Badge className="bg-gradient-purple-cyan text-white mb-4">
              {pageData.category}
            </Badge>
          )}
          
          <h1 className="text-4xl md:text-5xl font-black text-gradient-neon mb-6 leading-tight">
            {pageData.title}
          </h1>
          
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
            {pageData.description || pageData.shortDescription || 'Comprehensive guide with expert insights and detailed analysis.'}
          </p>
          
          <div className="flex items-center justify-center gap-4 text-white/60">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-medium">Updated {pageData.lastUpdated}</span>
          </div>
        </div>

        {/* Content Section */}
        <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl mb-12">
          <CardContent className="py-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-cyan-pink rounded-3xl flex items-center justify-center mx-auto mb-6 glow-cyan animate-pulse-neon">
                <Crown className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-neon mb-6">
                Coming Soon!
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
                This comprehensive {pageType} is currently being crafted by our expert team. 
                We're working hard to bring you the most detailed and accurate content.
              </p>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 max-w-2xl mx-auto mb-8">
                <h3 className="text-lg font-bold text-gradient-cyan-pink mb-4">What to expect:</h3>
                <ul className="text-left text-white/80 space-y-2">
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" />
                    <span>In-depth analysis and expert insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-neon-pink mt-0.5 flex-shrink-0" />
                    <span>Real-world testing and honest reviews</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-neon-purple mt-0.5 flex-shrink-0" />
                    <span>Step-by-step guides and practical tips</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-neon-violet mt-0.5 flex-shrink-0" />
                    <span>Updated information and latest trends</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/10 border-2 border-neon-purple/30 rounded-3xl mb-12">
          <CardContent className="text-center py-12">
            <div className="w-20 h-20 bg-gradient-neon rounded-3xl flex items-center justify-center mx-auto mb-6 glow-purple animate-pulse-neon">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl font-black text-gradient-neon mb-4">
              Explore More AI Content
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              While we're working on this page, discover our other comprehensive reviews and guides.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <button className="btn-premium">
                  <Gem className="w-4 h-4 mr-2" />
                  Browse Reviews
                </button>
              </Link>
              <Link to="/guides">
                <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-6 py-3 text-sm font-semibold border border-white/20 hover:border-neon-cyan/50 rounded-lg transition-all duration-300 hover-glow-cyan">
                  <BookOpen className="w-4 h-4 mr-2" />
                  View Guides
                </button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Related Content */}
        <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-purple-pink rounded-2xl flex items-center justify-center glow-pink">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-purple-pink">You Might Also Like</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {mockReviews.slice(0, 4).map((review) => (
                <Link key={review.id} to={`/${review.slug}`} className="group">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-neon-purple/50 transition-all duration-300 hover-glow-purple">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(review.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-white/20'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-bold text-gradient-cyan-pink">{review.rating}</span>
                    </div>
                    <h3 className="font-bold text-white group-hover:text-gradient-neon transition-colors mb-2">
                      {review.name}
                    </h3>
                    <p className="text-white/70 text-sm mb-3">{review.shortDescription.substring(0, 80)}...</p>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-gradient-cyan-pink text-white text-xs">{review.category}</Badge>
                      <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-neon-purple transition-colors" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UniversalPage;