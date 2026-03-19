import React, { useState } from 'react';
import { Upload, ChevronDown } from 'lucide-react';
import './ProductReviewPage.css';

const ProductReviews = () => {
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleWriteReview = () => {
    setIsReviewFormOpen(true);
  };

  const handleCancelReview = () => {
    setIsReviewFormOpen(false);
    setRating(0);
    setHoveredRating(0);
  };

  const handleStarClick = (starIndex) => {
    setRating(starIndex);
  };

  const handleStarHover = (starIndex) => {
    setHoveredRating(starIndex);
  };

  const handleStarLeave = () => {
    setHoveredRating(0);
  };

  const renderStars = (interactive = false, currentRating = 0) => {
    return (
      <div className="stars-container">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = interactive 
            ? (hoveredRating || rating) >= star 
            : currentRating >= star;
          
          return (
            <button
              key={star}
              type="button"
              className={`star ${interactive ? 'interactive' : ''} ${isFilled ? 'filled' : 'empty'}`}
              onClick={interactive ? () => handleStarClick(star) : undefined}
              onMouseEnter={interactive ? () => handleStarHover(star) : undefined}
              onMouseLeave={interactive ? handleStarLeave : undefined}
              disabled={!interactive}
            >
              <i className={`fa-star ${isFilled ? 'fa-solid' : 'fa-regular'}`}></i>
            </button>
          );
        })}
      </div>
    );
  };

  if (!isReviewFormOpen) {
    return (
      <div className="product-reviews-container">
        <h1 className="reviews-title">Product Reviews</h1>
        <div className="reviews-content-closed">
          <div className="left-section">
            {renderStars(false, 0)}
            <p className="no-reviews-text">Be the first to write a review</p>
          </div>
          <button className="write-review-btn" onClick={handleWriteReview}>
            Write a review
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-reviews-container">
      <h1 className="reviews-title">Product Reviews</h1>
      
      <div className="reviews-content-opened">
        <div className="left-section">
          {renderStars(false, 0)}
          <p className="no-reviews-text">Be the first to write a review</p>
        </div>
        <button className="cancel-review-btn" onClick={handleCancelReview}>
          Cancel review
        </button>
      </div>

      <div className="review-form">
        <h3 className="form-title">Write a review</h3>
        
        <div className="form-section">
          <label className="form-label">Rating</label>
          {renderStars(true, rating)}
        </div>

        <div className="form-section">
          <label className="form-label">Review Title</label>
          <input
            type="text"
            className="form-input"
            placeholder="Give your review a title"
          />
        </div>

        <div className="form-section">
          <label className="form-label">Review</label>
          <textarea
            className="form-textarea"
            placeholder="Write your comments here"
            rows="5"
          />
        </div>

        <div className="form-section">
          <label className="form-label">Picture/Video (optional)</label>
          <div className="upload-area">
            <Upload className="upload-icon" size={32} />
          </div>
        </div>

        <div className="form-section">
          <label className="form-label">
            Name (displayed publicly like John S.{' '}
            <ChevronDown className="dropdown-icon" size={16} />)
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter your name (public)"
          />
        </div>

        <div className="form-section">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-input"
            placeholder="Enter your email (private)"
          />
        </div>

        <div className="privacy-notice">
          <p>
            How we use your data: We'll only contact you about the review you left, and
            only if necessary. By submitting your review, you agree to Judge.me's{' '}
            <a href="#" className="privacy-link">terms</a>,{' '}
            <a href="#" className="privacy-link">privacy</a> and{' '}
            <a href="#" className="privacy-link">content policies</a>.
          </p>
        </div>

        <div className="form-actions">
          <button className="cancel-btn" onClick={handleCancelReview}>
            Cancel review
          </button>
          <button className="submit-btn">Submit Review</button>
        </div>
      </div>
    </div>
  );
};

export default ProductReviews;