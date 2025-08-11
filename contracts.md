# API Contracts for AI Reviews Website

## Overview
This document outlines the API contracts for migrating the AI Reviews website from mock data to a fully functional backend with MongoDB integration.

## Current Mock Data Structure

### Reviews Collection
```javascript
{
  id: String, // Unique identifier
  name: String, // Platform name (e.g., "Lovescape")
  slug: String, // URL slug for routing
  title: String, // SEO title for the page
  rating: Number, // Rating out of 5
  price: String, // Pricing information
  category: String, // Main category
  tags: [String], // Array of tags
  shortDescription: String, // Brief description
  pros: [String], // Array of pros
  cons: [String], // Array of cons
  features: {
    voiceChat: Boolean,
    imageGeneration: Boolean,
    customization: String, // "High", "Medium", "Low"
    nsfwContent: Boolean,
    platforms: [String] // ["Web", "Mobile"]
  },
  lastUpdated: String, // ISO date string
  isTopRated: Boolean
}
```

### Comparisons Collection
```javascript
{
  id: String,
  title: String,
  slug: String,
  apps: [String], // Array of review IDs
  winner: String, // ID of winning app
  summary: String,
  lastUpdated: String
}
```

## Required API Endpoints

### Reviews Endpoints
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/:slug` - Get review by slug
- `GET /api/reviews/top-rated` - Get top-rated reviews
- `GET /api/reviews/latest` - Get latest reviews
- `GET /api/reviews/category/:category` - Get reviews by category
- `POST /api/reviews` - Create new review (admin)
- `PUT /api/reviews/:id` - Update review (admin)
- `DELETE /api/reviews/:id` - Delete review (admin)

### Categories & Tags Endpoints
- `GET /api/categories` - Get all categories with counts
- `GET /api/tags` - Get all tags
- `GET /api/reviews/tag/:tag` - Get reviews by tag

### Comparisons Endpoints
- `GET /api/comparisons` - Get all comparisons
- `GET /api/comparisons/:slug` - Get comparison by slug
- `POST /api/comparisons` - Create new comparison (admin)

### Search Endpoints
- `GET /api/search?q={query}` - Search reviews and comparisons

## MongoDB Collections

### 1. reviews
- Store all review data with indexes on slug, category, tags, rating
- Index on `isTopRated` for performance
- Index on `lastUpdated` for latest reviews

### 2. comparisons
- Store comparison data with references to review IDs
- Index on slug for routing

### 3. categories (optional)
- Can be derived from reviews or stored separately
- Contains category metadata and counts

## Frontend Integration Points

### Mock Data Removal
Remove these mock functions and replace with API calls:
- `mockReviews` → API calls to `/api/reviews`
- `getReviewBySlug()` → `/api/reviews/:slug`
- `getTopRatedReviews()` → `/api/reviews/top-rated`
- `getLatestReviews()` → `/api/reviews/latest`
- `mockComparisons` → `/api/comparisons`
- `mockCategories` → `/api/categories`

### API Integration Files to Update
1. `/src/data/mock.js` - Replace with API service functions
2. `/src/pages/Homepage.jsx` - Update data fetching
3. `/src/pages/ReviewPage.jsx` - Update to fetch from API
4. `/src/components/Navbar.jsx` - Update dropdown data source

### New Files Needed
- `/src/services/api.js` - Centralized API service
- `/src/hooks/useReviews.js` - Custom hook for review data
- `/src/hooks/useComparisons.js` - Custom hook for comparison data
- `/src/contexts/DataContext.jsx` - Global state management (optional)

## Data Migration Plan

### Step 1: Backend Setup
1. Create MongoDB models for reviews, comparisons
2. Implement CRUD endpoints
3. Add data validation
4. Implement search functionality

### Step 2: Data Seeding
1. Migrate current mock data to MongoDB
2. Add proper indexes
3. Validate data integrity

### Step 3: Frontend Migration
1. Create API service layer
2. Replace mock data calls
3. Add loading states
4. Implement error handling
5. Add caching for better performance

### Step 4: Testing
1. Test all API endpoints
2. Verify frontend integration
3. Test search functionality
4. Performance testing

## Error Handling

### Backend
- Return proper HTTP status codes
- Consistent error response format
- Validation error messages
- 404 for not found resources

### Frontend
- Loading states for all data fetching
- Error boundaries for API failures
- Fallback content for missing data
- Retry mechanisms for failed requests

## SEO Considerations

### Backend Requirements
- Proper meta tags support
- Structured data (JSON-LD) for reviews
- Sitemap generation endpoint
- Robots.txt endpoint

### Frontend Updates
- Dynamic meta tags based on review data
- Structured data implementation
- Breadcrumbs with proper schema
- Open Graph tags for social sharing

## Performance Optimizations

### Backend
- Implement pagination for large datasets
- Add caching headers
- Database query optimization
- Image optimization if added later

### Frontend
- Lazy loading for review cards
- Infinite scroll for large lists
- Image lazy loading
- Bundle optimization

## Future Enhancements (Post-MVP)
- User reviews and ratings
- Admin dashboard for content management
- Advanced search filters
- Content moderation system
- Analytics integration
- Newsletter subscription

## Security Considerations
- Input validation and sanitization
- Rate limiting for API endpoints
- CORS configuration
- Environment variables for sensitive data
- SQL injection prevention (NoSQL injection)

This contract serves as the blueprint for seamless migration from mock data to a fully functional backend system.