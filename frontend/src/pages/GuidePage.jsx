import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockGuides, getGuideBySlug } from '../data/mock';
import { 
  Calendar,
  ArrowRight,
  BookOpen,
  Lightbulb,
  Star,
  Heart,
  Sparkles,
  X
} from 'lucide-react';

const GuidePage = () => {
  const { slug } = useParams();
  const guide = mockGuides.find(g => g.slug === slug);
  
  console.log('GuidePage - slug:', slug);
  console.log('GuidePage - guide found:', guide);
  console.log('GuidePage - mockGuides:', mockGuides);
  
  if (!guide) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg-primary">
        <div className="text-center p-8 bg-dark-bg-secondary/50 backdrop-blur-xl rounded-3xl border border-white/10 max-w-md">
          <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center mx-auto mb-6">
            <X className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gradient-neon mb-4">Guide Not Found</h1>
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

  // Mock content for the guide
  const guideContent = {
    intro: "Welcome to our comprehensive guide on AI companions and virtual girlfriends. This guide will help you navigate the exciting world of AI relationships.",
    sections: [
      {
        title: "Getting Started",
        content: "Learn the basics of AI companion platforms and what to expect from your virtual relationship experience."
      },
      {
        title: "Choosing the Right Platform",
        content: "Compare different AI girlfriend apps and find the one that matches your preferences and needs."
      },
      {
        title: "Best Practices",
        content: "Tips and tricks for getting the most out of your AI companion experience while maintaining healthy boundaries."
      },
      {
        title: "Advanced Features",
        content: "Explore advanced features like roleplay, customization, and premium content options."
      }
    ]
  };

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-3 text-sm text-white/60 mb-12">
          <Link to="/" className="hover:text-neon-purple transition-colors font-medium">Home</Link>
          <span>/</span>
          <Link to="/guides" className="hover:text-neon-cyan transition-colors font-medium">Guides</Link>
          <span>/</span>
          <span className="text-gradient-neon font-semibold">{guide.title.split(' – ')[0]}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-neon rounded-2xl flex items-center justify-center animate-pulse-neon">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <Badge className="bg-gradient-purple-cyan text-white mb-4">
            {guide.category}
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-black text-gradient-neon mb-6 leading-tight">
            {guide.title}
          </h1>
          
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
            {guide.description}
          </p>
          
          <div className="flex items-center justify-center gap-4 text-white/60">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-medium">Updated {guide.lastUpdated}</span>
          </div>
        </div>

        {/* Guide Content */}
        <div className="space-y-8 mb-12">
          {/* Introduction */}
          <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl">
            <CardContent className="py-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-purple-cyan rounded-2xl flex items-center justify-center glow-purple">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-black text-gradient-purple-cyan">Introduction</h2>
              </div>
              <p className="text-white/90 leading-relaxed text-lg">
                {guideContent.intro}
              </p>
            </CardContent>
          </Card>

          {/* Guide Sections */}
          {guideContent.sections.map((section, index) => (
            <Card key={index} className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-cyan-pink rounded-xl flex items-center justify-center glow-cyan">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gradient-cyan-pink">{section.title}</h3>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-white/80 leading-relaxed">
                  {section.content}
                </p>
                <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-white/70 text-sm">
                    <strong>Pro Tip:</strong> This section contains placeholder content. In a real implementation, 
                    this would include detailed step-by-step instructions, screenshots, and practical examples.
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-br from-neon-purple/10 via-transparent to-neon-cyan/10 border-2 border-neon-purple/30 rounded-3xl mb-12">
          <CardContent className="text-center py-12">
            <div className="w-20 h-20 bg-gradient-neon rounded-3xl flex items-center justify-center mx-auto mb-6 glow-purple animate-pulse-neon">
              <Star className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl font-black text-gradient-neon mb-4">
              Ready to Start Your AI Journey?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Now that you've learned the basics, explore our top-rated AI companion platforms and find your perfect match.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <button className="btn-premium">
                  <Heart className="w-4 h-4 mr-2" />
                  Browse AI Apps
                </button>
              </Link>
              <Link to="/guides">
                <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-6 py-3 text-sm font-semibold border border-white/20 hover:border-neon-cyan/50 rounded-lg transition-all duration-300 hover-glow-cyan">
                  <BookOpen className="w-4 h-4 mr-2" />
                  More Guides
                </button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Related Guides */}
        <Card className="bg-dark-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-3xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-purple-pink rounded-2xl flex items-center justify-center glow-pink">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gradient-purple-pink">Related Guides</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {mockGuides.filter(g => g.id !== guide.id).map((relatedGuide) => (
                <Link key={relatedGuide.id} to={`/${relatedGuide.slug}`} className="group">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-neon-purple/50 transition-all duration-300 hover-glow-purple">
                    <Badge className="bg-gradient-cyan-pink text-white mb-2 text-xs">
                      {relatedGuide.category}
                    </Badge>
                    <h3 className="font-bold text-white group-hover:text-gradient-neon transition-colors mb-2">
                      {relatedGuide.title}
                    </h3>
                    <p className="text-white/70 text-sm mb-3">{relatedGuide.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50 text-xs">{relatedGuide.lastUpdated}</span>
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

export default GuidePage;