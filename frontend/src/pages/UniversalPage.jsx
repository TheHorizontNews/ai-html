import React from 'react';
import { useParams } from 'react-router-dom';
import { mockReviews } from '../data/mock';
import ReviewPage from './ReviewPage';
import ComparisonPage from './ComparisonPage';
import GuidePage from './GuidePage';
import GenericPage from './GenericPage';
import { getPageBySlug } from '../data/allPages';

const UniversalPage = () => {
  const { slug } = useParams();
  
  // Check if it's a review
  const review = mockReviews.find(r => r.slug === slug);
  if (review) {
    return <ReviewPage />;
  }
  
  // Check if it's in our all pages data
  const pageData = getPageBySlug(slug);
  if (pageData) {
    if (pageData.type === 'comparison') {
      return <ComparisonPage />;
    } else if (pageData.type === 'guide') {
      return <GuidePage />;
    }
  }
  
  // Fallback to generic page
  return <GenericPage />;
};

export default UniversalPage;