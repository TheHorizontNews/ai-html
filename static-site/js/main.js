// AI Reviews - Main JavaScript File

// Utility functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Mobile menu functionality
function initMobileMenu() {
    const menuButton = $('.mobile-menu-button');
    const mobileMenu = $('.mobile-menu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const isOpen = mobileMenu.classList.contains('active');
            menuButton.innerHTML = isOpen ? '✕' : '☰';
        });
        
        // Close menu when clicking on links
        const mobileLinks = $$('.mobile-menu-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                menuButton.innerHTML = '☰';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('active');
                menuButton.innerHTML = '☰';
            }
        });
    }
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = $$('.scroll-animate');
    
    // Simple timeout-based animation for initial load
    setTimeout(() => {
        animatedElements.forEach(el => {
            el.classList.add('visible');
        });
    }, 100);
    
    // Optional: Use Intersection Observer for better performance
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}

// Tabs functionality
function initTabs() {
    const tabButtons = $$('.tabs-trigger');
    const tabContents = $$('.tabs-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const targetContent = $(`.tabs-content[data-tab="${target}"]`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Filter functionality for homepage
function initFilters() {
    const filterButtons = $$('.filter-button');
    const reviewCards = $$('.review-card');
    
    console.log('Initializing filters, found cards:', reviewCards.length);
    
    // Initially show all cards and make sure they stay visible
    reviewCards.forEach((card, index) => {
        card.style.display = 'block';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.style.visibility = 'visible';
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        console.log(`Card ${index}:`, card.getAttribute('data-tags'), card.getAttribute('data-price'));
    });
    
    filterButtons.forEach((button, index) => {
        console.log(`Filter button ${index}:`, button.getAttribute('data-filter'));
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const filter = button.getAttribute('data-filter');
            console.log('Filter clicked:', filter);
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            // Switch to "All Reviews" tab first if not already active
            const allTab = $('[data-tab="all"]');
            if (allTab && !allTab.classList.contains('active')) {
                // Remove active from all tab buttons
                $$('.tabs-trigger').forEach(t => t.classList.remove('active'));
                $$('.tabs-content').forEach(t => t.classList.remove('active'));
                
                // Activate all reviews tab
                allTab.classList.add('active');
                const allContent = $('.tabs-content[data-tab="all"]');
                if (allContent) {
                    allContent.classList.add('active');
                }
            }
            
            // Filter review cards immediately - no delay needed
            setTimeout(() => {
                filterReviewCards(filter);
            }, 50); // Very short delay just to ensure tab switch is complete
        });
    });
}

// Separate function for filtering cards to avoid conflicts
function filterReviewCards(filter) {
    const reviewCards = $$('.review-card');
    let visibleCount = 0;
    
    console.log('Filtering cards with filter:', filter);
    
    reviewCards.forEach((card, cardIndex) => {
        const tags = (card.getAttribute('data-tags') || '').toLowerCase();
        const price = (card.getAttribute('data-price') || '').toLowerCase();
        
        let shouldShow = false;
        
        if (filter === 'all') {
            shouldShow = true;
        } else if (filter === 'nsfw') {
            shouldShow = tags.includes('nsfw');
        } else if (filter === 'free') {
            shouldShow = price.includes('free') || tags.includes('free');
        } else if (filter === 'premium') {
            shouldShow = price.includes('$') || tags.includes('premium');
        }
        
        console.log(`Card ${cardIndex} should show:`, shouldShow, 'tags:', tags, 'price:', price);
        
        // Clear any existing timers by removing/adding classes
        card.classList.remove('filtering');
        
        if (shouldShow) {
            visibleCount++;
            // Show the card immediately
            card.style.display = 'block';
            card.style.visibility = 'visible';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.pointerEvents = 'auto';
        } else {
            // Hide the card immediately  
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.pointerEvents = 'none';
            // Don't change display or visibility to avoid layout shifts
        }
    });
    
    console.log(`Filtered: ${visibleCount} cards visible out of ${reviewCards.length} total`);
}

// Accordion functionality
function initAccordions() {
    const accordionTriggers = $$('.accordion-trigger');
    
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const accordionItem = trigger.closest('.accordion-item');
            const content = accordionItem.querySelector('.accordion-content');
            const icon = trigger.querySelector('.accordion-icon');
            
            // Toggle active state
            const isActive = accordionItem.classList.contains('active');
            
            // Close all other accordions (optional - remove for multiple open)
            $$('.accordion-item').forEach(item => {
                if (item !== accordionItem) {
                    item.classList.remove('active');
                    const itemContent = item.querySelector('.accordion-content');
                    const itemIcon = item.querySelector('.accordion-icon');
                    if (itemContent) itemContent.classList.remove('active');
                    if (itemIcon) itemIcon.style.transform = 'rotate(0deg)';
                }
            });
            
            // Toggle current accordion
            if (isActive) {
                accordionItem.classList.remove('active');
                content.classList.remove('active');
                if (icon) icon.style.transform = 'rotate(0deg)';
            } else {
                accordionItem.classList.add('active');
                content.classList.add('active');
                if (icon) icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

// Progress bar animations
function initProgressBars() {
    const progressBars = $$('.progress-bar');
    
    // Animate progress bars when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.getAttribute('data-progress') || '0';
                setTimeout(() => {
                    progressBar.style.width = targetWidth + '%';
                }, 200);
            }
        });
    }, {
        threshold: 0.5
    });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const anchorLinks = $$('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = $(`#${targetId}`);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Hero CTA functionality
function initHeroCTA() {
    const heroButton = $('.hero-cta-button');
    
    if (heroButton) {
        heroButton.addEventListener('click', () => {
            const topRatedTab = $('[data-tab="top-rated"]');
            if (topRatedTab) {
                topRatedTab.click();
                setTimeout(() => {
                    const reviewsSection = $('.tabs-content[data-tab="top-rated"]');
                    if (reviewsSection) {
                        reviewsSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 300);
            }
        });
    }
}

// Star rating display
function initStarRatings() {
    const starContainers = $$('.star-rating');
    
    starContainers.forEach(container => {
        const rating = parseFloat(container.getAttribute('data-rating') || '0');
        const stars = container.querySelectorAll('.star');
        
        stars.forEach((star, index) => {
            if (index < Math.floor(rating)) {
                star.classList.add('filled');
            }
        });
    });
}

// Copy to clipboard functionality
function initCopyToClipboard() {
    const copyButtons = $$('[data-copy]');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const textToCopy = button.getAttribute('data-copy');
            
            try {
                await navigator.clipboard.writeText(textToCopy);
                // Show success feedback
                const originalText = button.textContent;
                button.textContent = 'Copied!';
                button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.background = '';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    });
}

// Search functionality (if search is implemented)
function initSearch() {
    const searchInput = $('.search-input');
    const searchResults = $('.search-results');
    
    if (searchInput && searchResults) {
        let searchTimeout;
        
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                if (query.length > 2) {
                    performSearch(query);
                } else {
                    searchResults.innerHTML = '';
                    searchResults.style.display = 'none';
                }
            }, 300);
        });
    }
}

function performSearch(query) {
    // This would be implemented with actual search data
    // For now, it's a placeholder
    console.log('Searching for:', query);
}

// Lazy loading for images
function initLazyLoading() {
    const images = $$('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
        });
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollAnimations();
    initTabs();
    initFilters();
    initAccordions();
    initProgressBars();
    initSmoothScrolling();
    initHeroCTA();
    initStarRatings();
    initCopyToClipboard();
    initSearch();
    initLazyLoading();
    
    // Add loading class removal
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 100);
    
    console.log('AI Reviews static site initialized successfully!');
});

// Performance monitoring (optional)
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log(`Page loaded in ${Math.round(perfData.loadEventEnd - perfData.fetchStart)}ms`);
        }, 0);
    });
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Export functions for potential use in other scripts
window.AIReviews = {
    initMobileMenu,
    initScrollAnimations,
    initTabs,
    initFilters,
    initAccordions,
    $,
    $$
};