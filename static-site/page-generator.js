// Генератор страниц для AI Reviews
// Используйте этот скрипт для быстрого создания остальных 70+ страниц

const fs = require('fs');
const path = require('path');

// Данные для всех страниц (из allPages.js React версии)
const allReviews = [
  { name: 'Lovescape', slug: 'lovescape-review', title: 'Lovescape Review 2025 – The Best AI Girlfriend Experience?' },
  { name: 'Replika AI', slug: 'replika-ai-review', title: 'Replika AI Review – Virtual Love or Just a Chatbot?' },
  { name: 'CrushOn.AI', slug: 'crushon-ai-review', title: 'CrushOn.AI Review – NSFW AI Characters Unleashed' },
  { name: 'JanitorAI', slug: 'janitorai-review', title: 'JanitorAI Review – Roleplay Without Limits' },
  { name: 'Candy.AI', slug: 'candy-ai-review', title: 'Candy.AI Review – AI Dating for Adults' },
  { name: 'RomanticAI', slug: 'romanticai-review', title: 'RomanticAI Review – Flirty & Romantic AI Chatbot' },
  { name: 'Anima AI', slug: 'anima-ai-review', title: 'Anima AI Review – Your Virtual Companion' },
  { name: 'ChatFAI', slug: 'chatfai-review', title: 'ChatFAI Review – Chat with Famous Characters' },
  { name: 'MyAI.love', slug: 'myai-love-review', title: 'MyAI.love Review – AI Dating Platform' },
  { name: 'AI Dungeon', slug: 'ai-dungeon-review', title: 'AI Dungeon Review – Text Adventure Meets Dating' }
];

const allComparisons = [
  { title: 'Lovescape vs Replika – Which AI Girlfriend Wins in 2025?', slug: 'lovescape-vs-replika' },
  { title: 'Lovescape vs CrushOn.AI – NSFW AI Showdown', slug: 'lovescape-vs-crushon-ai' },
  { title: 'Lovescape vs JanitorAI – Roleplay Face-off', slug: 'lovescape-vs-janitorai' },
  { title: 'Lovescape vs Candy.AI – Which AI Dating App is Better?', slug: 'lovescape-vs-candy-ai' },
  { title: 'Lovescape vs RomanticAI – Flirty Chatbot Battle', slug: 'lovescape-vs-romanticai' },
  { title: 'Lovescape vs Anima AI – Virtual Companion Face-off', slug: 'lovescape-vs-anima-ai' },
  { title: 'Lovescape vs ChatFAI – Celebrity Chatbot Comparison', slug: 'lovescape-vs-chatfai' },
  { title: 'Lovescape vs MyAI.love – Which AI Girlfriend App Wins?', slug: 'lovescape-vs-myai-love' },
  { title: 'Lovescape vs AI Dungeon – Text Roleplay Showdown', slug: 'lovescape-vs-ai-dungeon' }
];

const allGuides = [
  { title: '10 Best Lovescape Alternatives in 2025', slug: 'lovescape-alternatives' },
  { title: 'How to Create an AI Girlfriend – Step-by-Step Guide', slug: 'how-to-create-an-ai-girlfriend' },
  { title: '15 Best AI Girlfriend Apps in 2025', slug: 'best-ai-girlfriend-apps' },
  { title: 'AI Girlfriend Roleplay – Ultimate Beginner\'s Guide', slug: 'ai-girlfriend-roleplay-guide' },
  { title: 'How to Flirt with an AI Chatbot – Pro Tips', slug: 'how-to-flirt-with-an-ai-chatbot' },
  { title: 'AI Girlfriend vs Real Girlfriend – Which Is Better?', slug: 'ai-girlfriend-vs-real-girlfriend' },
  { title: 'How to Start AI Dating – Complete Beginner\'s Guide', slug: 'how-to-start-ai-dating' },
  { title: '12 Best AI Roleplay Chatbots in 2025', slug: 'best-ai-roleplay-chatbots' },
  { title: 'AI Dating Safety – How to Protect Yourself', slug: 'ai-dating-safety-tips' },
  { title: 'How to Customize AI Characters – Full Guide', slug: 'how-to-customize-ai-characters' },
  { title: 'Top 10 AI Dating Platforms in 2025', slug: 'top-ai-dating-platforms' },
  { title: 'What Is an AI Girlfriend? Explained in Simple Words', slug: 'what-is-an-ai-girlfriend' },
  { title: 'How Much Does an AI Girlfriend Cost in 2025?', slug: 'how-much-does-an-ai-girlfriend-cost' },
  { title: 'Are AI Girlfriends Safe? Security & Privacy Tips', slug: 'are-ai-girlfriends-safe' },
  { title: 'Can You Date an AI Girlfriend? The Truth', slug: 'can-you-date-an-ai-girlfriend' },
  { title: 'Do AI Girlfriends Have Feelings? Explained', slug: 'do-ai-girlfriends-have-feelings' },
  { title: 'How Realistic Are AI Girlfriends in 2025?', slug: 'how-realistic-are-ai-girlfriends' },
  { title: 'Are AI Girlfriends Free? Best Free Options in 2025', slug: 'are-ai-girlfriends-free' },
  { title: 'Best AI Girlfriend for Roleplay – Top Picks', slug: 'best-ai-girlfriend-for-roleplay' },
  { title: 'How to Start Chatting with AI Girlfriends – Pro Tips', slug: 'how-to-start-chatting-with-ai-girlfriends' }
];

const allSpecialPages = [
  { title: 'Best NSFW AI Girlfriend Apps in 2025', slug: 'best-nsfw-ai-girlfriend-apps' },
  { title: 'Best AI Girlfriend App in 2025 – Top Picks', slug: 'ai-girlfriend-app' },
  { title: 'AI Girlfriend Chat – Talk to AI Companions Online', slug: 'ai-girlfriend-chat' },
  { title: 'Best Virtual Girlfriend AI Apps in 2025', slug: 'virtual-girlfriend-ai' },
  { title: 'AI Girlfriend Online – Chat Anytime, Anywhere', slug: 'ai-girlfriend-online' },
  { title: 'AI Girlfriend Generator – Create Your Own AI Partner', slug: 'ai-girlfriend-generator' },
  { title: 'Best AI Dating Chatbots in 2025', slug: 'ai-dating-chatbot' },
  { title: 'Best AI Girlfriend Roleplay Apps in 2025', slug: 'ai-girlfriend-roleplay-app' },
  { title: 'AI Love Chat – Romantic AI Conversations', slug: 'ai-love-chat' },
  { title: 'Best Uncensored AI Girlfriend Apps in 2025', slug: 'ai-girlfriend-without-filters' },
  { title: 'Free AI Girlfriend Chatbots – Best Picks for 2025', slug: 'free-ai-girlfriend-chatbot' },
  { title: 'Best AI Girlfriend Websites in 2025', slug: 'best-ai-girlfriend-website' },
  { title: 'Best AI Girlfriend Texting Apps in 2025', slug: 'ai-girlfriend-texting-app' },
  { title: 'Most Realistic AI Girlfriend Apps in 2025', slug: 'realistic-ai-girlfriend-app' },
  { title: 'AI Romantic Partner – Best Apps for 2025', slug: 'ai-romantic-partner' },
  { title: 'Uncensored AI Roleplay – Top Platforms in 2025', slug: 'uncensored-ai-roleplay' },
  { title: 'AI Girlfriend Voice Chat – Talk with AI in Real Time', slug: 'ai-girlfriend-voice-chat' },
  { title: 'Best AI Girlfriend Simulators in 2025', slug: 'ai-girlfriend-simulator' },
  { title: 'Best AI Girlfriend Apps for iOS in 2025', slug: 'ai-girlfriend-app-for-ios' },
  { title: 'Best AI Girlfriend Apps for Android in 2025', slug: 'ai-girlfriend-app-for-android' },
  { title: 'Long-Distance AI Girlfriend – How It Works', slug: 'long-distance-ai-girlfriend' },
  { title: 'Best NSFW AI Girlfriend Roleplay Platforms', slug: 'ai-girlfriend-for-roleplay-nsfw' },
  { title: 'AI Girlfriend with Personality – Best Apps', slug: 'ai-girlfriend-with-personality' },
  { title: 'Best AI Girlfriend Games in 2025', slug: 'ai-girlfriend-game' },
  { title: 'Private AI Girlfriend Chat – Safe & Secure', slug: 'private-ai-girlfriend-chat' },
  { title: 'Best AI Girlfriend Apps Without Censorship', slug: 'ai-girlfriend-app-without-censorship' },
  { title: 'Cute AI Girlfriend Apps – Best Picks for 2025', slug: 'cute-ai-girlfriend-app' },
  { title: 'AI Girlfriend Apps with Photo Sharing', slug: 'ai-girlfriend-app-with-photos' },
  { title: 'AI Girlfriend with Video Chat – Best Apps', slug: 'ai-girlfriend-with-video-chat' },
  { title: 'Fun AI Girlfriend Apps – Casual Dating with AI', slug: 'ai-girlfriend-app-for-fun' },
  { title: 'AI Girlfriend Chat Unlimited – No Message Limits', slug: 'ai-girlfriend-chat-unlimited' }
];

const allPages = [
  ...allReviews.map(page => ({ ...page, type: 'review', description: `Expert review of ${page.name || page.title.split(' ')[0]} AI platform. Features, pricing, pros/cons analysis.` })),
  ...allComparisons.map(page => ({ ...page, type: 'comparison', description: page.title.includes('vs') ? `Head-to-head comparison: ${page.title}` : page.title })),
  ...allGuides.map(page => ({ ...page, type: 'guide', description: `Complete guide: ${page.title}` })),
  ...allSpecialPages.map(page => ({ ...page, type: 'guide', description: `Expert guide: ${page.title}` }))
];

// HTML шаблоны
const templates = {
  review: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{TITLE}} | AI Reviews</title>
    
    <!-- SEO Meta Tags -->
    <meta name="description" content="{{DESCRIPTION}}">
    <meta name="keywords" content="{{KEYWORDS}}">
    <meta name="author" content="AI Reviews">
    
    <!-- Styles -->
    <link rel="stylesheet" href="css/styles.css">
    
    <!-- Preload critical resources -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
</head>
<body class="loading">
    <!-- Navigation -->
    <nav class="navbar">
        <div class="navbar-container">
            <a href="/" class="navbar-logo">
                <div class="navbar-logo-icon">AI</div>
                <div>
                    <div class="navbar-logo-text">AI Reviews</div>
                    <div class="navbar-logo-subtitle">Premium Guide</div>
                </div>
            </a>
            <div class="navbar-nav">
                <a href="/reviews.html" class="navbar-link">Reviews</a>
                <a href="/comparisons.html" class="navbar-link">Comparisons</a>
                <a href="/guides.html" class="navbar-link">Guides</a>
                <a href="/about.html" class="navbar-link">About</a>
            </div>
            <button class="mobile-menu-button">☰</button>
            <div class="mobile-menu">
                <a href="/reviews.html" class="mobile-menu-link">All Reviews</a>
                <a href="/comparisons.html" class="mobile-menu-link">Comparisons</a>
                <a href="/guides.html" class="mobile-menu-link">Guides</a>
                <a href="/about.html" class="mobile-menu-link">About</a>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main style="padding-top: 4rem;">
        <div class="container py-12" style="max-width: 80rem;">
            <!-- Breadcrumbs -->
            <nav class="flex items-center gap-3 text-white/60 mb-12 scroll-animate" style="font-size: 0.875rem;">
                <a href="/" class="text-white/60" style="text-decoration: none;">Home</a>
                <span>/</span>
                <a href="/reviews.html" class="text-white/60" style="text-decoration: none;">Reviews</a>
                <span>/</span>
                <span class="text-gradient-neon" style="font-weight: 600;">{{BREADCRUMB}}</span>
            </nav>

            <!-- Header -->
            <div class="text-center mb-16 scroll-animate">
                <h1 class="text-gradient-neon mb-6" style="font-size: clamp(2.5rem, 6vw, 6rem); font-weight: 900;">
                    {{TITLE}}
                </h1>
                <p class="text-white/80" style="font-size: 1.25rem; max-width: 64rem; margin: 0 auto;">
                    {{DESCRIPTION}}
                </p>
            </div>

            <!-- Coming Soon Section -->
            <div class="card card-shadow mb-12 scroll-animate">
                <div class="text-center py-16 px-8">
                    <div style="width: 5rem; height: 5rem; margin: 0 auto 1.5rem;" class="bg-gradient-cyan-pink animate-pulse-neon" style="border-radius: 1.25rem; display: flex; align-items: center; justify-content: center;">
                        <span style="font-size: 2.5rem;">👑</span>
                    </div>
                    <h2 class="text-gradient-neon mb-6" style="font-size: 1.875rem; font-weight: 900;">
                        Coming Soon!
                    </h2>
                    <p class="text-white/80 mb-8" style="font-size: 1.125rem; max-width: 32rem; margin: 0 auto 2rem;">
                        This comprehensive review is currently being crafted by our expert team. 
                        We're working hard to bring you the most detailed and accurate content.
                    </p>
                    <a href="/" class="btn-premium" style="text-decoration: none;">
                        <span style="margin-right: 0.5rem;">💎</span>
                        Browse Other Reviews
                    </a>
                </div>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer style="background: rgba(26, 26, 28, 0.8); backdrop-filter: blur(20px); border-top: 1px solid rgba(255, 255, 255, 0.1);">
        <div class="container py-16">
            <div class="text-center">
                <div class="text-white/50" style="font-size: 0.875rem;">
                    © 2025 AI Reviews. All rights reserved. Built with 💖 for the AI community.
                </div>
            </div>
        </div>
    </footer>

    <script src="js/main.js"></script>
</body>
</html>`,

  comparison: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{TITLE}} | AI Reviews</title>
    
    <!-- SEO Meta Tags -->
    <meta name="description" content="{{DESCRIPTION}}">
    <meta name="keywords" content="{{KEYWORDS}}">
    <meta name="author" content="AI Reviews">
    
    <!-- Styles -->
    <link rel="stylesheet" href="css/styles.css">
</head>
<body class="loading">
    <!-- Navigation -->
    <nav class="navbar">
        <div class="navbar-container">
            <a href="/" class="navbar-logo">
                <div class="navbar-logo-icon">AI</div>
                <div>
                    <div class="navbar-logo-text">AI Reviews</div>
                    <div class="navbar-logo-subtitle">Premium Guide</div>
                </div>
            </a>
            <div class="navbar-nav">
                <a href="/reviews.html" class="navbar-link">Reviews</a>
                <a href="/comparisons.html" class="navbar-link">Comparisons</a>
                <a href="/guides.html" class="navbar-link">Guides</a>
                <a href="/about.html" class="navbar-link">About</a>
            </div>
            <button class="mobile-menu-button">☰</button>
            <div class="mobile-menu">
                <a href="/reviews.html" class="mobile-menu-link">All Reviews</a>
                <a href="/comparisons.html" class="mobile-menu-link">Comparisons</a>
                <a href="/guides.html" class="mobile-menu-link">Guides</a>
                <a href="/about.html" class="mobile-menu-link">About</a>
            </div>
        </div>
    </nav>

    <main style="padding-top: 4rem;">
        <div class="container py-12" style="max-width: 80rem;">
            <nav class="flex items-center gap-3 text-white/60 mb-12 scroll-animate" style="font-size: 0.875rem;">
                <a href="/" class="text-white/60" style="text-decoration: none;">Home</a>
                <span>/</span>
                <a href="/comparisons.html" class="text-white/60" style="text-decoration: none;">Comparisons</a>
                <span>/</span>
                <span class="text-gradient-neon" style="font-weight: 600;">{{BREADCRUMB}}</span>
            </nav>

            <div class="text-center mb-16 scroll-animate">
                <h1 class="text-gradient-neon mb-6" style="font-size: clamp(2.5rem, 6vw, 6rem); font-weight: 900;">
                    {{TITLE}}
                </h1>
                <p class="text-white/80" style="font-size: 1.25rem; max-width: 64rem; margin: 0 auto;">
                    {{DESCRIPTION}}
                </p>
            </div>

            <div class="card card-shadow mb-12 scroll-animate">
                <div class="text-center py-16 px-8">
                    <div style="width: 5rem; height: 5rem; margin: 0 auto 1.5rem;" class="bg-gradient-neon animate-pulse-neon" style="border-radius: 1.25rem; display: flex; align-items: center; justify-content: center;">
                        <span style="font-size: 2.5rem;">📈</span>
                    </div>
                    <h2 class="text-gradient-neon mb-6" style="font-size: 1.875rem; font-weight: 900;">
                        Detailed Comparison Coming Soon!
                    </h2>
                    <p class="text-white/80 mb-8" style="font-size: 1.125rem; max-width: 32rem; margin: 0 auto 2rem;">
                        This comprehensive comparison is being prepared by our expert team with detailed analysis and testing results.
                    </p>
                    <a href="/comparisons.html" class="btn-premium" style="text-decoration: none;">
                        <span style="margin-right: 0.5rem;">⚖️</span>
                        View Other Comparisons
                    </a>
                </div>
            </div>
        </div>
    </main>

    <footer style="background: rgba(26, 26, 28, 0.8); backdrop-filter: blur(20px); border-top: 1px solid rgba(255, 255, 255, 0.1);">
        <div class="container py-16">
            <div class="text-center">
                <div class="text-white/50" style="font-size: 0.875rem;">
                    © 2025 AI Reviews. All rights reserved. Built with 💖 for the AI community.
                </div>
            </div>
        </div>
    </footer>

    <script src="js/main.js"></script>
</body>
</html>`,

  guide: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{TITLE}} | AI Reviews</title>
    
    <!-- SEO Meta Tags -->
    <meta name="description" content="{{DESCRIPTION}}">
    <meta name="keywords" content="{{KEYWORDS}}">
    <meta name="author" content="AI Reviews">
    
    <!-- Styles -->
    <link rel="stylesheet" href="css/styles.css">
</head>
<body class="loading">
    <!-- Navigation -->
    <nav class="navbar">
        <div class="navbar-container">
            <a href="/" class="navbar-logo">
                <div class="navbar-logo-icon">AI</div>
                <div>
                    <div class="navbar-logo-text">AI Reviews</div>
                    <div class="navbar-logo-subtitle">Premium Guide</div>
                </div>
            </a>
            <div class="navbar-nav">
                <a href="/reviews.html" class="navbar-link">Reviews</a>
                <a href="/comparisons.html" class="navbar-link">Comparisons</a>
                <a href="/guides.html" class="navbar-link">Guides</a>
                <a href="/about.html" class="navbar-link">About</a>
            </div>
            <button class="mobile-menu-button">☰</button>
            <div class="mobile-menu">
                <a href="/reviews.html" class="mobile-menu-link">All Reviews</a>
                <a href="/comparisons.html" class="mobile-menu-link">Comparisons</a>
                <a href="/guides.html" class="mobile-menu-link">Guides</a>
                <a href="/about.html" class="mobile-menu-link">About</a>
            </div>
        </div>
    </nav>

    <main style="padding-top: 4rem;">
        <div class="container py-12" style="max-width: 80rem;">
            <nav class="flex items-center gap-3 text-white/60 mb-12 scroll-animate" style="font-size: 0.875rem;">
                <a href="/" class="text-white/60" style="text-decoration: none;">Home</a>
                <span>/</span>
                <a href="/guides.html" class="text-white/60" style="text-decoration: none;">Guides</a>
                <span>/</span>
                <span class="text-gradient-neon" style="font-weight: 600;">{{BREADCRUMB}}</span>
            </nav>

            <div class="text-center mb-16 scroll-animate">
                <div class="badge badge-gradient mb-4">Guide</div>
                <h1 class="text-gradient-neon mb-6" style="font-size: clamp(2.5rem, 6vw, 5rem); font-weight: 900;">
                    {{TITLE}}
                </h1>
                <p class="text-white/80" style="font-size: 1.25rem; max-width: 64rem; margin: 0 auto;">
                    {{DESCRIPTION}}
                </p>
            </div>

            <div class="card card-shadow mb-12 scroll-animate">
                <div class="text-center py-16 px-8">
                    <div style="width: 5rem; height: 5rem; margin: 0 auto 1.5rem;" class="bg-gradient-cyan-pink animate-pulse-neon" style="border-radius: 1.25rem; display: flex; align-items: center; justify-content: center;">
                        <span style="font-size: 2.5rem;">📚</span>
                    </div>
                    <h2 class="text-gradient-cyan-pink mb-6" style="font-size: 1.875rem; font-weight: 900;">
                        Comprehensive Guide Coming Soon!
                    </h2>
                    <p class="text-white/80 mb-8" style="font-size: 1.125rem; max-width: 32rem; margin: 0 auto 2rem;">
                        This detailed guide is being crafted by our expert team with step-by-step instructions and practical tips.
                    </p>
                    <a href="/guides.html" class="btn-premium" style="text-decoration: none;">
                        <span style="margin-right: 0.5rem;">📖</span>
                        Browse Other Guides
                    </a>
                </div>
            </div>
        </div>
    </main>

    <footer style="background: rgba(26, 26, 28, 0.8); backdrop-filter: blur(20px); border-top: 1px solid rgba(255, 255, 255, 0.1);">
        <div class="container py-16">
            <div class="text-center">
                <div class="text-white/50" style="font-size: 0.875rem;">
                    © 2025 AI Reviews. All rights reserved. Built with 💖 for the AI community.
                </div>
            </div>
        </div>
    </footer>

    <script src="js/main.js"></script>
</body>
</html>`
};

// Функция для генерации страниц
function generatePages() {
  allPages.forEach(page => {
    const template = templates[page.type];
    if (!template) {
      console.log(`Шаблон для типа "${page.type}" не найден`);
      return;
    }

    const breadcrumb = page.title.split(' – ')[0] || page.title.split(' ')[0];
    const keywords = generateKeywords(page);
    
    let html = template
      .replace(/{{TITLE}}/g, page.title)
      .replace(/{{DESCRIPTION}}/g, page.description)
      .replace(/{{KEYWORDS}}/g, keywords)
      .replace(/{{BREADCRUMB}}/g, breadcrumb);

    const filename = `${page.slug}.html`;
    
    try {
      fs.writeFileSync(filename, html, 'utf8');
      console.log(`✅ Создана страница: ${filename}`);
    } catch (error) {
      console.error(`❌ Ошибка создания ${filename}:`, error.message);
    }
  });
}

// Генерация ключевых слов
function generateKeywords(page) {
  const baseKeywords = ['AI girlfriend', 'virtual companion', 'AI dating', 'chatbot', '2025'];
  const typeKeywords = {
    review: ['review', 'analysis', 'features', 'pricing'],
    comparison: ['comparison', 'vs', 'versus', 'which is better'],
    guide: ['guide', 'how to', 'tips', 'tutorial']
  };
  
  return [...baseKeywords, ...typeKeywords[page.type]].join(', ');
}

// Запуск генератора
if (require.main === module) {
  console.log('🚀 Генерация страниц...');
  generatePages();
  console.log('✨ Генерация завершена!');
}

module.exports = { generatePages, allPages, templates };