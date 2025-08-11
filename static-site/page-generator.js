// Генератор страниц для AI Reviews
// Используйте этот скрипт для быстрого создания остальных 70+ страниц

const fs = require('fs');
const path = require('path');

// Данные для всех страниц (из allPages.js React версии)
const allPages = [
  // Reviews
  { type: 'review', slug: 'janitorai-review', title: 'JanitorAI Review – Roleplay Without Limits', description: 'Popular roleplay platform with extensive character options and flexible content policies.' },
  { type: 'review', slug: 'candy-ai-review', title: 'Candy.AI Review – AI Dating for Adults', description: 'Adult-focused AI dating platform with realistic interactions and intimate conversations.' },
  { type: 'review', slug: 'romanticai-review', title: 'RomanticAI Review – Flirty & Romantic AI Chatbot', description: 'Flirty and romantic AI chatbot for intimate conversations.' },
  { type: 'review', slug: 'anima-ai-review', title: 'Anima AI Review – Your Virtual Companion', description: 'Virtual AI companion focused on meaningful relationships.' },
  
  // Comparisons
  { type: 'comparison', slug: 'lovescape-vs-crushon-ai', title: 'Lovescape vs CrushOn.AI – NSFW AI Showdown', description: 'Lovescape provides premium experience while CrushOn.AI offers more affordable pricing.' },
  { type: 'comparison', slug: 'lovescape-vs-janitorai', title: 'Lovescape vs JanitorAI – Roleplay Face-off', description: 'Premium features versus free options - which platform wins?' },
  { type: 'comparison', slug: 'crushon-ai-vs-janitorai', title: 'CrushOn.AI vs JanitorAI – NSFW Platform Comparison', description: 'CrushOn.AI offers better user experience while JanitorAI provides more free content.' },
  
  // Guides
  { type: 'guide', slug: 'how-to-create-an-ai-girlfriend', title: 'How to Create an AI Girlfriend – Step-by-Step Guide', description: 'Learn how to create your own AI girlfriend with our comprehensive guide.' },
  { type: 'guide', slug: 'ai-girlfriend-roleplay-guide', title: 'AI Girlfriend Roleplay – Ultimate Beginner\'s Guide', description: 'Master the art of AI girlfriend roleplay with tips and tricks.' },
  { type: 'guide', slug: 'how-to-flirt-with-an-ai-chatbot', title: 'How to Flirt with an AI Chatbot – Pro Tips', description: 'Learn the best techniques for flirting with AI companions.' },
  { type: 'guide', slug: 'ai-girlfriend-vs-real-girlfriend', title: 'AI Girlfriend vs Real Girlfriend – Which Is Better?', description: 'Honest comparison between AI and real relationships.' },
  
  // Special pages
  { type: 'guide', slug: 'best-nsfw-ai-girlfriend-apps', title: 'Best NSFW AI Girlfriend Apps in 2025', description: 'Top uncensored AI girlfriend platforms for adult content.' },
  { type: 'guide', slug: 'ai-girlfriend-app', title: 'Best AI Girlfriend App in 2025 – Top Picks', description: 'Find the perfect AI girlfriend app with our expert recommendations.' },
  { type: 'guide', slug: 'virtual-girlfriend-ai', title: 'Best Virtual Girlfriend AI Apps in 2025', description: 'Comprehensive guide to virtual AI girlfriend applications.' },
  { type: 'guide', slug: 'free-ai-girlfriend-chatbot', title: 'Free AI Girlfriend Chatbots – Best Picks for 2025', description: 'Best free AI girlfriend options available in 2025.' }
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