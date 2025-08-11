import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';
import { getReviewBySlug, mockReviews } from '../data/mock';
import { 
  Star, 
  Check, 
  X, 
  Calendar, 
  DollarSign, 
  Smartphone, 
  Globe, 
  Mic, 
  Image as ImageIcon,
  Settings,
  Shield,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Crown,
  Gem,
  Zap,
  Heart
} from 'lucide-react';

const ReviewPage = () => {
  const { slug } = useParams();
  const review = getReviewBySlug(slug);

  // Debug logging
  console.log('ReviewPage - slug:', slug);
  console.log('ReviewPage - review found:', review);
  console.log('ReviewPage - mockReviews available:', mockReviews.length);

  if (!review) {
    console.error('Review not found for slug:', slug);
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg-primary">
        <div className="text-center p-8 bg-dark-bg-secondary/50 backdrop-blur-xl rounded-3xl border border-white/10">
          <div className="w-20 h-20 bg-gradient-neon rounded-2xl flex items-center justify-center mx-auto mb-6 glow-purple">
            <X className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gradient-neon mb-4">Review Not Found</h1>
          <p className="text-white/70 mb-6">The review you're looking for doesn't exist.</p>
          <p className="text-white/50 text-sm mb-4">Slug: {slug}</p>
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

  const alternatives = mockReviews
    .filter(r => r.id !== review.id && r.category === review.category)
    .slice(0, 3);

  const faqData = [
    {
      question: `Is ${review.name} worth it?`,
      answer: `Based on our comprehensive testing, ${review.name} offers excellent value for its feature set. The platform excels in conversation quality and user experience, making it a solid investment for those seeking premium AI companionship.`
    },
    {
      question: `Is ${review.name} safe to use?`,
      answer: `${review.name} implements industry-standard security measures including data encryption and privacy controls. Always review their privacy policy and terms of service before sharing personal information.`
    },
    {
      question: `Does ${review.name} offer a free trial?`,
      answer: `Check the official ${review.name} website for current promotional offers and trial periods. Many platforms offer limited free access or trial periods for new users.`
    },
    {
      question: `How does ${review.name} compare to alternatives?`,
      answer: `Each platform has unique strengths. ${review.name} particularly excels in its specialized features while other platforms may better suit different use cases. See our detailed comparison section below.`
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-3 text-sm text-white/60 mb-12 scroll-animate">
          <Link to="/" className="hover:text-neon-purple transition-colors font-medium">Home</Link>
          <span>/</span>
          <Link to="/reviews" className="hover:text-neon-cyan transition-colors font-medium">Reviews</Link>
          <span>/</span>
          <span className="text-gradient-neon font-semibold">{review.name}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center animate-glow-rotate">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div className="w-16 h-16 bg-gradient-purple-cyan rounded-2xl flex items-center justify-center animate-pulse-neon" style={{ animationDelay: '0.5s' }}>
              <Crown className="w-8 h-8 text-white" />
            </div>
            <div className="w-16 h-16 bg-gradient-cyan-pink rounded-2xl flex items-center justify-center animate-glow-rotate" style={{ animationDelay: '1s' }}>
              <Gem className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-gradient-neon mb-6 leading-tight">
            {review.title}
          </h1>
          
          <div className="flex items-center justify-center gap-8 mb-8 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(review.rating) 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-white/20'
                    }`}
                  />
                ))}
              </div>
              <span className="text-3xl font-black text-gradient-cyan-pink">{review.rating}</span>
            </div>
            <Separator orientation="vertical" className="h-8 bg-white/20" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-purple-cyan rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-neon-cyan">{review.price}</span>
            </div>
            <Separator orientation="vertical" className="h-8 bg-white/20" />
            <div className="flex items-center gap-3 text-white/60">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-medium">Updated {review.lastUpdated}</span>
            </div>
          </div>
          
          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
            {review.shortDescription}
          </p>
        </div>

        {/* Quick Summary Card */}
        <Card className="mb-12 bg-dark-bg-secondary/50 backdrop-blur-xl border-2 border-neon-purple/30 rounded-3xl overflow-hidden scroll-animate">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/10"></div>
          <CardHeader className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-neon rounded-2xl flex items-center justify-center glow-purple">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-neon">Quick Summary</h2>
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-neon-cyan mb-4 flex items-center text-lg">
                  <Check className="w-6 h-6 mr-3 bg-neon-cyan/20 rounded-full p-1" />
                  Pros
                </h3>
                <ul className="space-y-3">
                  {review.pros.map((pro, index) => (
                    <li key={index} className="flex items-start gap-3 text-white/90">
                      <Check className="w-5 h-5 text-neon-cyan mt-1 flex-shrink-0 bg-neon-cyan/20 rounded-full p-1" />
                      <span className="font-medium">{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-neon-pink mb-4 flex items-center text-lg">
                  <X className="w-6 h-6 mr-3 bg-red-500/20 rounded-full p-1" />
                  Cons
                </h3>
                <ul className="space-y-3">
                  {review.cons.map((con, index) => (
                    <li key={index} className="flex items-start gap-3 text-white/90">
                      <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0 bg-red-500/20 rounded-full p-1" />
                      <span className="font-medium">{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Overview */}
        <Card className="mb-12 bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl card-shadow scroll-animate">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-purple-cyan rounded-2xl flex items-center justify-center glow-cyan">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-purple-cyan">Features Overview</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  review.features.voiceChat ? 'bg-gradient-neon glow-purple group-hover:glow-cyan' : 'bg-white/10 text-white/40'
                }`}>
                  <Mic className="w-8 h-8" />
                </div>
                <p className="font-bold text-white text-lg mb-1">Voice Chat</p>
                <p className="text-sm text-white/60">{review.features.voiceChat ? 'Available' : 'Not Available'}</p>
              </div>
              
              <div className="text-center group">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  review.features.imageGeneration ? 'bg-gradient-cyan-pink glow-cyan group-hover:glow-pink' : 'bg-white/10 text-white/40'
                }`}>
                  <ImageIcon className="w-8 h-8" />
                </div>
                <p className="font-bold text-white text-lg mb-1">Image Generation</p>
                <p className="text-sm text-white/60">{review.features.imageGeneration ? 'Available' : 'Not Available'}</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-purple-pink glow-pink group-hover:glow-purple flex items-center justify-center transition-all duration-300">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-white text-lg mb-1">Customization</p>
                <p className="text-sm text-white/60">{review.features.customization}</p>
              </div>
              
              <div className="text-center group">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  review.features.nsfwContent ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30'
                }`}>
                  <Shield className="w-8 h-8" />
                </div>
                <p className="font-bold text-white text-lg mb-1">Content</p>
                <p className="text-sm text-white/60">{review.features.nsfwContent ? 'NSFW Allowed' : 'SFW Only'}</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-neon glow-purple group-hover:glow-cyan flex items-center justify-center transition-all duration-300">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-white text-lg mb-1">Platform</p>
                <p className="text-sm text-white/60">{review.features.platforms.join(', ')}</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-purple-cyan glow-cyan group-hover:glow-purple flex items-center justify-center transition-all duration-300">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-white text-lg mb-1">Mobile</p>
                <p className="text-sm text-white/60">{review.features.platforms.includes('Mobile') ? 'Yes' : 'Web Only'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Review Sections */}
        <div className="grid gap-12 mb-12">
          <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl card-shadow scroll-animate">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-cyan-pink rounded-2xl flex items-center justify-center glow-pink">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-black text-gradient-cyan-pink">User Experience</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white font-semibold">Interface Design</span>
                    <span className="font-bold text-gradient-neon">8.5/10</span>
                  </div>
                  <Progress value={85} className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-purple-cyan rounded-full transition-all duration-1000 glow-purple"></div>
                  </Progress>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white font-semibold">Conversation Quality</span>
                    <span className="font-bold text-gradient-neon">9.0/10</span>
                  </div>
                  <Progress value={90} className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-cyan-pink rounded-full transition-all duration-1000 glow-cyan"></div>
                  </Progress>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white font-semibold">Performance</span>
                    <span className="font-bold text-gradient-neon">8.0/10</span>
                  </div>
                  <Progress value={80} className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-purple-pink rounded-full transition-all duration-1000 glow-pink"></div>
                  </Progress>
                </div>
              </div>
              <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-white/90 leading-relaxed">
                  The platform delivers an exceptional user experience with premium interface design and highly responsive interactions. 
                  Conversation quality consistently impresses with natural, context-aware responses and excellent memory retention across sessions.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl card-shadow scroll-animate">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-purple-pink rounded-2xl flex items-center justify-center glow-purple">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-black text-gradient-purple-pink">Pricing & Value</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-6 bg-gradient-to-br from-neon-purple/10 to-neon-cyan/10 rounded-2xl border border-white/20">
                  <h3 className="font-bold text-2xl text-gradient-neon mb-3">Current Pricing</h3>
                  <div className="text-4xl font-black text-gradient-cyan-pink mb-4">{review.price}</div>
                  <p className="text-white/80 leading-relaxed">
                    Competitive pricing for premium AI companionship features. Excellent value proposition considering the advanced capabilities and regular updates.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-white text-lg mb-3 flex items-center">
                      <Check className="w-5 h-5 text-neon-cyan mr-2" />
                      What's Included:
                    </h4>
                    <ul className="space-y-2 text-white/80">
                      <li className="flex items-center"><Sparkles className="w-4 h-4 text-neon-purple mr-2" />Unlimited conversations</li>
                      <li className="flex items-center"><Crown className="w-4 h-4 text-neon-cyan mr-2" />Character customization</li>
                      <li className="flex items-center"><Gem className="w-4 h-4 text-neon-pink mr-2" />Premium features access</li>
                      <li className="flex items-center"><Heart className="w-4 h-4 text-neon-violet mr-2" />Priority support</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-3">Value Rating:</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-white/80">Features vs Price</span>
                        <span className="text-neon-cyan font-bold">9/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/80">Market Comparison</span>
                        <span className="text-neon-pink font-bold">8/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/80">Overall Value</span>
                        <span className="text-gradient-neon font-bold">8.5/10</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alternatives */}
        {alternatives.length > 0 && (
          <Card className="mb-12 bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl card-shadow scroll-animate">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-neon rounded-2xl flex items-center justify-center glow-purple">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-black text-gradient-neon">Similar Alternatives</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                {alternatives.map((alt) => (
                  <Link key={alt.id} to={`/${alt.slug}`} className="group">
                    <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-neon-purple/50 transition-all duration-300 hover-glow-purple hover:scale-105">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-xl text-white group-hover:text-gradient-neon transition-all duration-300">
                          {alt.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-bold text-gradient-cyan-pink">{alt.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-white/70 mb-4 group-hover:text-white/90 transition-colors">
                        {alt.shortDescription.substring(0, 100)}...
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-neon-cyan bg-neon-cyan/20 px-3 py-1 rounded-full">
                          {alt.price}
                        </span>
                        <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-neon-purple group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* FAQ */}
        <Card className="mb-12 bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl card-shadow scroll-animate">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-cyan-pink rounded-2xl flex items-center justify-center glow-cyan">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-cyan-pink">Frequently Asked Questions</h2>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqData.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-white/10 rounded-xl bg-white/5 backdrop-blur-md">
                  <AccordionTrigger className="text-left hover:text-gradient-neon px-6 py-4 font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-white/80 px-6 pb-4 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/10 border-2 border-neon-purple/30 rounded-3xl overflow-hidden scroll-animate">
          <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/5 via-transparent to-neon-cyan/5"></div>
          <CardContent className="relative z-10 text-center py-16 px-8">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center animate-pulse-neon">
                <Crown className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-black text-gradient-neon mb-6">
              Ready to try {review.name}?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Based on our comprehensive review, {review.name} offers exceptional features for premium AI companionship. 
              Visit their official website to explore the platform and start your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href="https://lovescape.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block"
              >
                <button className="btn-premium text-lg px-10 py-4 group">
                  <ExternalLink className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                  Visit {review.name}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </a>
              <Link to="/comparisons">
                <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-10 py-4 text-lg font-semibold border border-white/20 hover:border-neon-cyan/50 rounded-xl transition-all duration-300 hover-glow-cyan group">
                  <ArrowRight className="w-5 h-5 mr-3 group-hover:rotate-90 transition-transform" />
                  Compare Alternatives
                </button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Author Box */}
        <Card className="mt-12 bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl card-shadow scroll-animate">
          <CardContent className="py-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-gradient-neon rounded-2xl flex items-center justify-center text-white font-black text-2xl glow-purple animate-pulse-neon">
                AR
              </div>
              <div>
                <h3 className="font-bold text-xl text-gradient-neon mb-2">AI Reviews Expert Team</h3>
                <p className="text-white/70 leading-relaxed">
                  Our expert reviewers have extensive experience testing AI platforms, dating apps, and virtual companionship services. 
                  This review was last updated on <span className="text-neon-cyan font-semibold">{review.lastUpdated}</span> to ensure accuracy and relevance.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReviewPage;