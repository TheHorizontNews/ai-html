import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockComparisons, mockReviews, getComparisonBySlug } from '../data/mock';
import { 
  Star, 
  Check, 
  X, 
  Calendar, 
  DollarSign, 
  Crown,
  Sparkles,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

const ComparisonPage = () => {
  const { slug } = useParams();
  const comparison = mockComparisons.find(c => c.slug === slug);
  
  console.log('ComparisonPage - slug:', slug);
  console.log('ComparisonPage - comparison found:', comparison);
  console.log('ComparisonPage - mockComparisons:', mockComparisons);
  
  if (!comparison) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg-primary">
        <div className="text-center p-8 bg-dark-bg-secondary/50 backdrop-blur-xl rounded-3xl border border-white/10 max-w-md">
          <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center mx-auto mb-6">
            <X className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gradient-neon mb-4">Comparison Not Found</h1>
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

  const app1 = mockReviews.find(r => r.id === comparison.apps[0]);
  const app2 = mockReviews.find(r => r.id === comparison.apps[1]);

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-3 text-sm text-white/60 mb-12">
          <Link to="/" className="hover:text-neon-purple transition-colors font-medium">Home</Link>
          <span>/</span>
          <Link to="/comparisons" className="hover:text-neon-cyan transition-colors font-medium">Comparisons</Link>
          <span>/</span>
          <span className="text-gradient-neon font-semibold">{comparison.title.split(' – ')[0]}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center animate-pulse-neon">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-gradient-neon mb-6 leading-tight">
            {comparison.title}
          </h1>
          
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
            {comparison.summary}
          </p>
          
          <div className="flex items-center justify-center gap-4 text-white/60">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-medium">Updated {comparison.lastUpdated}</span>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* App 1 */}
          <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/10 opacity-50"></div>
            <CardHeader className="relative z-10 text-center">
              <div className="w-20 h-20 bg-gradient-purple-cyan rounded-2xl flex items-center justify-center mx-auto mb-4 glow-purple">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-neon mb-2">{app1?.name}</h2>
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(app1?.rating || 0) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xl font-bold text-gradient-cyan-pink">{app1?.rating}</span>
              </div>
              <div className="text-lg font-bold text-neon-cyan bg-neon-cyan/20 px-4 py-2 rounded-full inline-block">
                {app1?.price}
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-neon-cyan mb-3 flex items-center">
                    <Check className="w-5 h-5 mr-2" />
                    Pros
                  </h3>
                  <ul className="space-y-2">
                    {app1?.pros.slice(0, 3).map((pro, index) => (
                      <li key={index} className="flex items-start gap-2 text-white/90 text-sm">
                        <Check className="w-4 h-4 text-neon-cyan mt-1 flex-shrink-0" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/${app1?.slug}`}>
                  <button className="w-full btn-premium mt-4">
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Read {app1?.name} Review
                  </button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* App 2 */}
          <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 via-transparent to-neon-pink/10 opacity-50"></div>
            <CardHeader className="relative z-10 text-center">
              <div className="w-20 h-20 bg-gradient-cyan-pink rounded-2xl flex items-center justify-center mx-auto mb-4 glow-cyan">
                <Crown className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-neon mb-2">{app2?.name}</h2>
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(app2?.rating || 0) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xl font-bold text-gradient-purple-pink">{app2?.rating}</span>
              </div>
              <div className="text-lg font-bold text-neon-pink bg-neon-pink/20 px-4 py-2 rounded-full inline-block">
                {app2?.price}
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-neon-pink mb-3 flex items-center">
                    <Check className="w-5 h-5 mr-2" />
                    Pros
                  </h3>
                  <ul className="space-y-2">
                    {app2?.pros.slice(0, 3).map((pro, index) => (
                      <li key={index} className="flex items-start gap-2 text-white/90 text-sm">
                        <Check className="w-4 h-4 text-neon-pink mt-1 flex-shrink-0" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/${app2?.slug}`}>
                  <button className="w-full btn-premium mt-4">
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Read {app2?.name} Review
                  </button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Winner Section */}
        <Card className="bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/10 border-2 border-neon-purple/30 rounded-3xl mb-12">
          <CardContent className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-neon rounded-3xl flex items-center justify-center mx-auto mb-6 glow-purple animate-pulse-neon">
              <Crown className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl font-black text-gradient-neon mb-4">
              🏆 Winner: {comparison.winner === comparison.apps[0] ? app1?.name : app2?.name}
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              {comparison.summary}
            </p>
            <Link to={`/${comparison.winner === comparison.apps[0] ? app1?.slug : app2?.slug}`}>
              <button className="btn-premium btn-hero">
                <Crown className="w-5 h-5 mr-2" />
                Read Winner Review
              </button>
            </Link>
          </CardContent>
        </Card>

        {/* More Comparisons */}
        <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl">
          <CardHeader>
            <h2 className="text-3xl font-black text-gradient-cyan-pink text-center">More Comparisons</h2>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {mockComparisons.filter(c => c.id !== comparison.id).map((comp) => (
                <Link key={comp.id} to={`/${comp.slug}`} className="group">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-neon-purple/50 transition-all duration-300 hover-glow-purple">
                    <h3 className="font-bold text-white group-hover:text-gradient-neon transition-colors mb-2">
                      {comp.title}
                    </h3>
                    <p className="text-white/70 text-sm">{comp.summary}</p>
                    <div className="flex items-center justify-end mt-2">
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

export default ComparisonPage;