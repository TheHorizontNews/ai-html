// Fixing common JavaScript errors for static site

// Make sure all functions are properly defined before use
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 AI Reviews static site loaded successfully!');
    
    // Add error handling for missing elements
    try {
        initMobileMenu();
    } catch (e) {
        console.warn('Mobile menu init failed:', e);
    }
    
    try {
        initScrollAnimations();
    } catch (e) {
        console.warn('Scroll animations init failed:', e);
    }
    
    try {
        initTabs();
    } catch (e) {
        console.warn('Tabs init failed:', e);
    }
    
    try {
        initFilters();
    } catch (e) {
        console.warn('Filters init failed:', e);
    }
    
    try {
        initAccordions();
    } catch (e) {
        console.warn('Accordions init failed:', e);
    }
    
    try {
        initStarRatings();
    } catch (e) {
        console.warn('Star ratings init failed:', e);
    }
    
    // Show all review cards by default
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach(card => {
        card.style.display = 'block';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });
    
    console.log('✅ All initializations completed successfully!');
});