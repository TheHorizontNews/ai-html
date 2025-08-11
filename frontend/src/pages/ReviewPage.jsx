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
  ExternalLink
} from 'lucide-react';

const ReviewPage = () => {
  const { slug } = useParams();
  const review = getReviewBySlug(slug);

  if (!review) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Review Not Found</h1>
          <Link to="/">
            <Button>Back to Homepage</Button>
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
      answer: `Based on our testing, ${review.name} offers good value for its features. However, the final decision depends on your specific needs and budget.`
    },
    {
      question: `Is ${review.name} safe to use?`,
      answer: `${review.name} implements standard security measures. Always read their privacy policy and terms of service before sharing personal information.`
    },
    {
      question: `Does ${review.name} offer a free trial?`,
      answer: `Check the official ${review.name} website for current promotional offers and trial periods, as these may change over time.`
    },
    {
      question: `How does ${review.name} compare to alternatives?`,
      answer: `Each platform has its strengths. ${review.name} excels in certain areas while other platforms may be better suited for different use cases. See our comparison section below.`
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
          <Link to="/" className="hover:text-neon-green transition-colors">Home</Link>
          <span>/</span>
          <Link to="/reviews" className="hover:text-neon-green transition-colors">Reviews</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">{review.name}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {review.title}
          </h1>
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(review.rating) 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{review.rating}</span>
            </div>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2 text-electric-blue">
              <DollarSign className="w-5 h-5" />
              <span className="font-semibold text-lg">{review.price}</span>
            </div>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Updated {review.lastUpdated}</span>
            </div>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {review.shortDescription}
          </p>
        </div>

        {/* Quick Summary Card */}
        <Card className="mb-8 border-2 border-neon-green/20 bg-gradient-to-r from-neon-green/5 to-electric-blue/5">
          <CardHeader>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Quick Summary</h2>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-neon-green mb-3 flex items-center">
                  <Check className="w-5 h-5 mr-2" />
                  Pros
                </h3>
                <ul className="space-y-2">
                  {review.pros.map((pro, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <Check className="w-4 h-4 text-neon-green mt-1 flex-shrink-0" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-red-500 mb-3 flex items-center">
                  <X className="w-5 h-5 mr-2" />
                  Cons
                </h3>
                <ul className="space-y-2">
                  {review.cons.map((con, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <X className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Overview */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Features Overview</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
                  review.features.voiceChat ? 'bg-neon-green/20 text-neon-green' : 'bg-gray-200 text-gray-400'
                }`}>
                  <Mic className="w-6 h-6" />
                </div>
                <p className="font-medium text-gray-900 dark:text-white">Voice Chat</p>
                <p className="text-sm text-gray-500">{review.features.voiceChat ? 'Available' : 'Not Available'}</p>
              </div>
              <div className="text-center">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
                  review.features.imageGeneration ? 'bg-electric-blue/20 text-electric-blue' : 'bg-gray-200 text-gray-400'
                }`}>
                  <ImageIcon className="w-6 h-6" />
                </div>
                <p className="font-medium text-gray-900 dark:text-white">Image Generation</p>
                <p className="text-sm text-gray-500">{review.features.imageGeneration ? 'Available' : 'Not Available'}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-neon-green/20 text-neon-green flex items-center justify-center">
                  <Settings className="w-6 h-6" />
                </div>
                <p className="font-medium text-gray-900 dark:text-white">Customization</p>
                <p className="text-sm text-gray-500">{review.features.customization}</p>
              </div>
              <div className="text-center">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
                  review.features.nsfwContent ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                }`}>
                  <Shield className="w-6 h-6" />
                </div>
                <p className="font-medium text-gray-900 dark:text-white">Content</p>
                <p className="text-sm text-gray-500">{review.features.nsfwContent ? 'NSFW Allowed' : 'SFW Only'}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-electric-blue/20 text-electric-blue flex items-center justify-center">
                  <Globe className="w-6 h-6" />
                </div>
                <p className="font-medium text-gray-900 dark:text-white">Platform</p>
                <p className="text-sm text-gray-500">{review.features.platforms.join(', ')}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-neon-green/20 text-neon-green flex items-center justify-center">
                  <Smartphone className="w-6 h-6" />
                </div>
                <p className="font-medium text-gray-900 dark:text-white">Mobile</p>
                <p className="text-sm text-gray-500">{review.features.platforms.includes('Mobile') ? 'Yes' : 'Web Only'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Review Sections */}
        <div className="grid gap-8 mb-8">
          <Card>
            <CardHeader>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">User Experience</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 dark:text-gray-300">Interface Design</span>
                    <span className="font-medium">8.5/10</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 dark:text-gray-300">Conversation Quality</span>
                    <span className="font-medium">9.0/10</span>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 dark:text-gray-300">Performance</span>
                    <span className="font-medium">8.0/10</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-4">
                The platform offers a smooth user experience with intuitive navigation and responsive design. 
                Conversation quality is consistently high with natural responses and good memory retention.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Pricing & Value</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">Current Pricing</h3>
                  <div className="text-2xl font-bold text-electric-blue">{review.price}</div>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Pricing is competitive for the features offered. Consider the free trial if available.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">What's Included:</h4>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                    <li>• Unlimited conversations</li>
                    <li>• Character customization</li>
                    <li>• Premium features access</li>
                    <li>• Priority support</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alternatives */}
        {alternatives.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Similar Alternatives</h2>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {alternatives.map((alt) => (
                  <Link key={alt.id} to={`/${alt.slug}`} className="group">
                    <div className="p-4 border rounded-lg hover:border-neon-green transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-neon-green">
                          {alt.name}
                        </h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium">{alt.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {alt.shortDescription.substring(0, 80)}...
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-electric-blue">{alt.price}</span>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-neon-green" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* FAQ */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Frequently Asked Questions</h2>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left hover:text-neon-green">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 dark:text-gray-400">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-neon-green/10 to-electric-blue/10 border-2 border-neon-green/30">
          <CardContent className="text-center py-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to try {review.name}?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              Based on our comprehensive review, {review.name} offers solid features for AI companionship. 
              Visit their official website to learn more or start your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-neon-green to-electric-blue text-white px-8 py-3">
                <ExternalLink className="w-4 h-4 mr-2" />
                Visit {review.name}
              </Button>
              <Link to="/comparisons">
                <Button variant="outline" className="px-8 py-3">
                  Compare Alternatives
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Author Box */}
        <Card className="mt-8">
          <CardContent className="py-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-neon-green to-electric-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                AR
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">AI Reviews Team</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Expert reviewers with extensive experience in AI platforms and dating apps. 
                  Updated on {review.lastUpdated}.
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