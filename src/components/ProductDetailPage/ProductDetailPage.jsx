import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getGenreData, getGenreConfig } from '../../data/genreData';
import { addToRecentlyViewed } from '../utils/recentlyViewed';
import UpcomingDetailPage from './UpcomingDetailPage';
import ProductReviews from './ProductReviewPage';
import VinylReviewsCarousel from '../Header/Header-Review/Header-review';
import RecentlyViewedSection from '../Header/Header-Recently/Header-recently';
import Footer from '../Footer/Footer';
import './UpcomingDetailPage.css'

// FAQ Component
const FAQSection = () => {
  const [activeItems, setActiveItems] = useState(new Set());

  const toggleFAQ = (index) => {
    const newActiveItems = new Set(activeItems);
    if (newActiveItems.has(index)) {
      newActiveItems.delete(index);
    } else {
      newActiveItems.add(index);
    }
    setActiveItems(newActiveItems);
  };

  const faqData = [
    {
      question: "Why are many releases announced for pre-order but not available for purchase?",
      answer: [
        "We are a European label and for the majority of our releases, we only have the European rights, meaning that they're produced for the European market only. Because of this, these releases are not available for purchase at our MOV shop.",
        "Are you located outside of Europe? This is most likely the reason why the product is not available to you. We are sorry for any disappointment that may have caused!",
        "If the record is essential for your collection (which we would understand!), we'd advise to search for European shops or marketplaces."
      ]
    },
    {
      question: "What does 'pre-order' mean?",
      answer: [
        "A pre-order product is a product which still needs to be produced. So, after your purchase, you won't receive this product immediately. We strive to send these on the Release Date which you can find on the product page under the collapsible tab called \"Details\".",
        "Keep in consideration that manufacturing processes can always turn out to be delayed so this Release Date, acts as a guideline."
      ]
    },
    {
      question: "Combining items in stock and pre-order items",
      answer: [
        "When the ordered item is in stock, we always aim to dispatch your order as soon as possible.",
        "The pre-order articles have an (expected) release date listed on the product page. We usually ship out these pre-order articles several days before the release date, to ensure that you will receive the record on - or as close as possible to - the release date.",
        "If you place an order with both pre-order items and items the MOV Shop has in stock, your entire order will be shipped on the latest pre-order date of any of the pre-ordered items. If you do not wish to wait, please place separate orders."
      ]
    },
    {
      question: "The color of my vinyl differs from product picture",
      answer: [
        "By buying a product from our shop, you're buying a great product which has been made with care. But vinyl is a delicate product, and each pressing is unique!",
        "This means that some products can differ from how they look on our website compared with the physical product. On our website, we create mock-ups with to give the best possible representation of our product. However, due to the unique pressing process of some of these products, we can never guarantee that this looks exactly the same. This can mean that colours might differ slightly from the represented colour on our website. Please make sure to keep this in mind when shopping on our website.",
        "To sum up, it can indeed differ slightly from the picture on our website, but it also means you have a true one of a kind, very rare copy!"
      ]
    }
  ];

  return (
    <div className="faq-container">
      
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <p className="faq-subtitle">
        You can also check out our complete FAQ section <a href="#" className="faq-link">here</a>.
      </p>

      {faqData.map((item, index) => (
        <div key={index} className={`faq-item ${activeItems.has(index) ? 'active' : ''}`}>
          <button
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            <span>{item.question}</span>
            <span className="faq-toggle">
              {activeItems.has(index) ? '−' : '+'}
            </span>
          </button>
          <div className="faq-answer">
            <div className="faq-answer-content">
              {item.answer.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ProductDetailPage = ({ addToCart, addToRecentlyViewed: propAddToRecentlyViewed }) => {
  const { genreSlug, id } = useParams();

  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Carousel states
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredAlbum, setHoveredAlbum] = useState(null);
  const [hoveredText, setHoveredText] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [screenSize, setScreenSize] = useState('desktop');

  // Check screen size for responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width <= 480) {
        setScreenSize('mobile');
      } else if (width <= 768) {
        setScreenSize('tablet');
      } else if (width <= 1024) {
        setScreenSize('small-desktop');
      } else {
        setScreenSize('desktop');
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    const genreData = getGenreData(genreSlug);
    const foundProduct = genreData.find(item => item.id === parseInt(id));

    if (foundProduct) {

      const images = [foundProduct.image];


      if (foundProduct.hoverImage && foundProduct.hoverImage !== foundProduct.image) {
        images.push(foundProduct.hoverImage);
      }


      if (foundProduct.promotionalImage) {
        images.push(foundProduct.promotionalImage);
      } else {

        images.push("https://via.placeholder.com/600x600/333/fff?text=Promotional+Image");
      }


      if (foundProduct.lyricalImage) {
        images.push(foundProduct.lyricalImage);
      } else {

        images.push("https://via.placeholder.com/600x600/666/fff?text=Lyrics+%26+Info");
      }

      const enhancedProduct = {
        ...foundProduct,
        images: images,
        imageLabels: [
          'Album Cover',
          foundProduct.hoverImage ? 'Alternative Cover' : null,
          'Promotional',
          'Lyrics & Info'
        ].filter(Boolean),
        availability: foundProduct.availability === 'in-stock' ? 'Available now - Dispatched in 3 days' :
          foundProduct.availability === 'pre-order' ? 'Pre-order - Expected delivery in 2-3 weeks' :
            'Currently unavailable',
        features: foundProduct.features || [],
        spotifyEmbedUrl: foundProduct.spotifyEmbedUrl || null,
        shipping: `Free shipping on orders over €50. Standard delivery takes 3-5 business days. 
        Express shipping available for an additional €9.99. International shipping rates vary by location.`,

        tracklist: foundProduct.tracklist || {
          sideA: ["In C Part 1"],
          sideB: ["In C Part 2"]
        },
        details: foundProduct.details || {
          releaseDate: "08-08-2025",
          originalReleaseYear: "1968",
          grams: "180g",
          vinylColor: "Gold",
          genre: foundProduct.genre || "Classical",
          numberOfDiscs: "1 LP",
          speed: "33 RPM",
          recordSize: "12\"",
          barcode: "8719262040199",
          catalogueNumber: "MOVCL039"
        },
        description: foundProduct.description || "This is a remarkable album that showcases the artist's unique sound and creative vision. A must-have for any serious collector.",
        shippingInfo: foundProduct.shippingInfo || {
          info: [
            "Shipping costs will be calculated at checkout depending on your country.",
            "We ship to over 40 countries from our warehouse in the Netherlands.",
            "Our sturdy packaging is designed to ensure your vinyl arrives in pristine condition.",
            "If your order includes pre-order items, the entire order will be shipped on the latest pre-order release date. If you prefer not to wait, please place your orders separately.",
            "We ship most in-stock items within 2-7 working days."
          ]
        }
      };

      setProduct(enhancedProduct);

      addToRecentlyViewed({
        id: enhancedProduct.id,
        genreSlug,
        artist: enhancedProduct.artist,
        title: enhancedProduct.title,
        price: enhancedProduct.price,
        image: enhancedProduct.image,
        hoverImage: enhancedProduct.hoverImage,
        originalPrice: enhancedProduct.originalPrice,
        tags: enhancedProduct.tags,
        availability: enhancedProduct.availability,
        genre: enhancedProduct.genre
      });

      const relatedProducts = genreData
        .filter(item => item.id !== parseInt(id))
        .slice(0, 8) // Get more items for carousel
        .map(item => ({
          id: item.id,
          artist: item.artist, // Changed from title to artist
          title: item.title, // Changed from subtitle to title
          price: item.price,
          image: item.image,
          hoverImage: item.hoverImage, // Added hover image
          label: item.availability === 'pre-order' ? 'Pre-Order' :
            item.availability === 'in-stock' ? 'In Stock' : 'Sold Out',
          genreSlug: genreSlug,
          availability: item.availability
        }));

      setRecommendations(relatedProducts);
    }
  }, [genreSlug, id]);

  // Carousel functions
  const ITEMS_PER_VIEW = 5;
  const totalItems = recommendations.length;

  const nextSlide = () => {
    if (isAnimating || totalItems === 0) return;

    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalItems);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const prevSlide = () => {
    if (isAnimating || totalItems === 0) return;

    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const getVisibleItems = () => {
    const items = [];
    for (let i = 0; i < ITEMS_PER_VIEW; i++) {
      const index = (currentIndex + i) % totalItems;
      items.push(recommendations[index]);
    }
    return items;
  };

  const handleAddToCart = () => {
    if (product && addToCart) {
      addToCart({
        id: product.id,
        title: product.title,
        artist: product.artist,
        price: product.price,
        image: product.image,
        genre: product.genre,
        genreSlug: genreSlug
      });
    }
  };

  const handleRecommendationClick = (item) => {
    addToRecentlyViewed({
      id: item.id,
      genreSlug: item.genreSlug,
      artist: item.artist,
      title: item.title,
      price: item.price,
      image: item.image,
      availability: item.availability
    });
  };

  const handleThumbnailClick = (index) => {
    setSelectedImageIndex(index);
  };

  const toggleDropdown = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  // Function to get appropriate alt text for each image
  const getImageAltText = (index) => {
    const labels = product.imageLabels;
    if (labels && labels[index]) {
      return `${product.artist} - ${product.title} - ${labels[index]}`;
    }
    return `${product.artist} - ${product.title} - Image ${index + 1}`;
  };

  // Function to handle image loading errors
  const handleImageError = (e, index) => {
    console.warn(`Failed to load image at index ${index}:`, e.target.src);
    e.target.src = "https://via.placeholder.com/600x600/ccc/999?text=Image+Not+Available";
  };

  const handleRecommendationImageError = (e, fallbackSrc = null) => {
    if (fallbackSrc && e.target.src !== fallbackSrc) {
      e.target.src = fallbackSrc;
    } else {
      e.target.src = 'https://via.placeholder.com/260x260/f0f0f0/666?text=No+Image';
    }
  };

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="loading">Product not found</div>
          <Link to={`/genre/${genreSlug}`} className="back-link">
            ← Back to {genreSlug} albums
          </Link>
        </div>
      </div>
    );
  }

  const visibleItems = screenSize === 'desktop' ? getVisibleItems() : recommendations;
  const canNavigate = totalItems > ITEMS_PER_VIEW && screenSize === 'desktop';
  const isGridLayout = screenSize !== 'desktop';

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb-container">
        <Link to="/">Home</Link>
        <span> <i class="fa-solid fa-angle-up fa-rotate-90"></i> </span>
        <Link to={`/genre/${genreSlug}`}>{getGenreConfig(genreSlug).name}</Link>
        <span> <i class="fa-solid fa-angle-up fa-rotate-90"></i> </span>
        <span>{product.title}</span>
      </div>

      {/* Main Product Section */}
      <div className="product-main-section">
        {/* Product Image with Carousel */}
        <div className="product-image-container">
          
          <div className="main-product-image">
            <img
              src={product.images[selectedImageIndex]}
              alt={getImageAltText(selectedImageIndex)}
              onError={(e) => handleImageError(e, selectedImageIndex)}
            />
            {/* Optional: Add image label overlay */}
            {product.imageLabels && product.imageLabels[selectedImageIndex] && (
              <div className="image-label-overlay">
                {product.imageLabels[selectedImageIndex]}
              </div>
            )}
          </div>
          <div className="image-thumbnails">
            {product.images.map((image, index) => (
              <div
                key={index}
                className={`thumbnail ${index === selectedImageIndex ? 'active' : ''}`}
                onClick={() => handleThumbnailClick(index)}
                title={product.imageLabels ? product.imageLabels[index] : `View ${index + 1}`}
              >
                <img
                  src={image}
                  alt={getImageAltText(index)}
                  onError={(e) => handleImageError(e, index)}
                />
                {/* Optional: Add small label on thumbnails */}
                {product.imageLabels && product.imageLabels[index] && (
                  <div className="thumbnail-label">
                    {product.imageLabels[index]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Product Info Container */}
        <div className="product-info-container">
          {/* Artist Name */}
          <div className="artist-name-container">
            <h1 className="artist-name">{product.artist}</h1>
          </div>

          {/* Album Title */}
          <div className="album-title-container">
            <h2 className="album-title">{product.title}</h2>
          </div>

          {/* Price */}
          <div className="price-container">
            <span className="price">{product.price}</span>
          </div>

          {/* Release Date */}
          <div className="release-info-container">
            <span className="release-label">Release date:</span>
            <span className="release-date">September 19, 2025</span>
          </div>

          {/* Add to Cart Button */}
          <div className="add-to-cart-container">
            <button className="add-to-cart-button" onClick={handleAddToCart}>
              ADD TO CART <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>


          {/* Product Features */}
          <div className="features-container">
            {product.features && product.features.length > 0 && product.features.map((feature, index) => (
              <div key={index} className="feature-item">
                <span className="feature-bullet">•</span>
                <span className="feature-text">{feature}</span>
              </div>
            ))}
          </div>

          {/* Spotify Embed */}
          {product.spotifyEmbedUrl ? (
            <div className="spotify-container">
              <div className="spotify-title-container">

              </div>
              <div className="spotify-iframe-container">
                <iframe
                  data-testid="embed-iframe"
                  style={{ borderRadius: '12px' }}
                  src={product.spotifyEmbedUrl}
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen=""
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`Spotify embed for ${product.artist} - ${product.title}`}
                />
              </div>
            </div>
          ) : (
            <div className="spotify-unavailable-container">
              <p className="spotify-unavailable-text">Spotify preview not available for this album.</p>
            </div>
          )}

          {/* Product Details Dropdown */}
          <div className="product-details-dropdown">

            <div className="detail-item">
              <button
                className="detail-header"
                onClick={() => toggleDropdown('tracklist')}
              >
                TRACKLIST
                <div className="arrow-icon-wrapper">
                  <i className={`fa-solid ${activeDropdown === 'tracklist' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
              </button>
              <div className={`detail-content ${activeDropdown === 'tracklist' ? 'active' : ''}`}>
                <div className="detail-content-inner">
                  {product.tracklist.sideA && (
                    <div className="track-section">
                      <h4>Side A</h4>
                      <ul className="track-list">
                        {product.tracklist.sideA.map((track, index) => (
                          <li key={index}>{index + 1}. {track}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {product.tracklist.sideB && (
                    <div className="track-section">
                      <h4>Side B</h4>
                      <ul className="track-list">
                        {product.tracklist.sideB.map((track, index) => (
                          <li key={index}>{index + 1}. {track}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="detail-item">
              <button
                className="detail-header"
                onClick={() => toggleDropdown('details')}
              >
                DETAILS
                <div className="arrow-icon-wrapper">
                  <i className={`fa-solid ${activeDropdown === 'details' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
              </button>
              <div className={`detail-content ${activeDropdown === 'details' ? 'active' : ''}`}>
                <div className="detail-content-inner">
                  <ul className="details-list">
                    <li><strong>Release date:</strong> {product.details.releaseDate}</li>
                    <li><strong>Original Release Year:</strong> {product.details.originalReleaseYear}</li>
                    <li><strong>Grams:</strong> {product.details.grams}</li>
                    <li><strong>Vinyl colour:</strong> {product.details.vinylColor}</li>
                    <li><strong>Genre:</strong> {product.details.genre}</li>
                    <li><strong>Number of discs:</strong> {product.details.numberOfDiscs}</li>
                    <li><strong>Speed (RPM):</strong> {product.details.speed}</li>
                    <li><strong>Record Size:</strong> {product.details.recordSize}</li>
                    <li><strong>Barcode (EAN):</strong> {product.details.barcode}</li>
                    <li><strong>Catalogue number:</strong> {product.details.catalogueNumber}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="detail-item">
              <button
                className="detail-header"
                onClick={() => toggleDropdown('description')}
              >
                DESCRIPTION
                <div className="arrow-icon-wrapper">
                  <i className={`fa-solid ${activeDropdown === 'description' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
              </button>
              <div className={`detail-content ${activeDropdown === 'description' ? 'active' : ''}`}>
                <div className="detail-content-inner">
                  <p>{product.description}</p>
                  <p><strong>The small print:</strong><br />
                    • Due to rights restrictions, this item is only available in Europe.</p>
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div className="detail-item">
              <button
                className="detail-header"
                onClick={() => toggleDropdown('shipping')}
              >
                SHIPPING
                <div className="arrow-icon-wrapper">
                  <i className={`fa-solid ${activeDropdown === 'shipping' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
              </button>
              <div className={`detail-content ${activeDropdown === 'shipping' ? 'active' : ''}`}>
                <div className="detail-content-inner">
                  {product.shippingInfo.info.map((info, index) => (
                    <p key={index}>• {info}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations with Carousel */}
      <div className={`recommendations-section ${screenSize}`}>
        <div className="recommendations-title-container">
          <h3 className="recommendations-title">We Think You'll Like</h3>
        </div>

        {/* Grid Layout for Mobile/Tablet/Small Desktop */}
        {isGridLayout ? (
          <div className={`recommendations-grid ${screenSize}`}>
            {recommendations.map((item, index) => {
              const albumKey = `rec-grid-${item.genreSlug}-${item.id}-${index}`;
              const isHovered = hoveredAlbum === albumKey;

              return (
                <Link
                  key={albumKey}
                  to={`/product/${item.genreSlug}/${item.id}`}
                  className={`recommendation-card ${screenSize}`}
                  onMouseEnter={() => setHoveredAlbum(albumKey)}
                  onMouseLeave={() => setHoveredAlbum(null)}
                  onClick={() => handleRecommendationClick(item)}
                >
                  <div className="card-image">
                    <div className="album-image-wrapper">
                      <img
                        src={item.image}
                        alt={`${item.artist} - ${item.title}`}
                        className={`album-image default ${isHovered ? 'hovered' : ''}`}
                        onError={(e) => handleRecommendationImageError(e)}
                      />
                      {item.hoverImage && item.hoverImage !== item.image && (
                        <img
                          src={item.hoverImage}
                          alt={`${item.artist} - ${item.title} (Back cover)`}
                          className={`album-image hover ${isHovered ? 'hovered' : ''}`}
                          onError={(e) => handleRecommendationImageError(e, item.image)}
                        />
                      )}
                    </div>
                    <span className="card-label">{item.label}</span>
                  </div>
                  <div className="card-info">
                    <h4
                      className={`${hoveredText === `${albumKey}-artist` ? 'hovered' : ''}`}
                      onMouseEnter={() => setHoveredText(`${albumKey}-artist`)}
                      onMouseLeave={() => setHoveredText(null)}
                    >
                      {item.artist}
                    </h4>
                    <p
                      className={`${hoveredText === `${albumKey}-title` ? 'hovered' : ''}`}
                      onMouseEnter={() => setHoveredText(`${albumKey}-title`)}
                      onMouseLeave={() => setHoveredText(null)}
                    >
                      {item.title}
                    </p>
                    <span className="card-price">{item.price}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          /* Desktop Carousel Layout */
          <div className="carousel-container">
            {canNavigate && (
              <button
                onClick={prevSlide}
                disabled={isAnimating}
                className="carousel-nav-button prev"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div className={`carousel-track ${!canNavigate ? 'no-nav' : ''}`}>
              <div className={`carousel-items ${isAnimating ? 'animating' : ''}`}>
                {visibleItems.map((item, index) => {
                  const albumKey = `rec-${item.genreSlug}-${item.id}-${currentIndex}-${index}`;
                  const isHovered = hoveredAlbum === albumKey;

                  return (
                    <Link
                      key={albumKey}
                      to={`/product/${item.genreSlug}/${item.id}`}
                      className="carousel-album-item"
                      onMouseEnter={() => setHoveredAlbum(albumKey)}
                      onMouseLeave={() => setHoveredAlbum(null)}
                      onClick={() => handleRecommendationClick(item)}
                    >
                      <div className="carousel-album-image-container">
                        <div className="album-image-wrapper">
                          <img
                            src={item.image}
                            alt={`${item.artist} - ${item.title}`}
                            className={`album-image default ${isHovered ? 'hovered' : ''}`}
                            onError={(e) => handleRecommendationImageError(e)}
                          />
                          {item.hoverImage && item.hoverImage !== item.image && (
                            <img
                              src={item.hoverImage}
                              alt={`${item.artist} - ${item.title} (Back cover)`}
                              className={`album-image hover ${isHovered ? 'hovered' : ''}`}
                              onError={(e) => handleRecommendationImageError(e, item.image)}
                            />
                          )}
                        </div>
                        <span className="carousel-card-label">{item.label}</span>
                      </div>

                      <div className="carousel-album-info">
                        <h3
                          className={`carousel-album-artist ${hoveredText === `${albumKey}-artist` ? 'hovered' : ''}`}
                          onMouseEnter={() => setHoveredText(`${albumKey}-artist`)}
                          onMouseLeave={() => setHoveredText(null)}
                        >
                          {item.artist}
                        </h3>
                        <p
                          className={`carousel-album-title ${hoveredText === `${albumKey}-title` ? 'hovered' : ''}`}
                          onMouseEnter={() => setHoveredText(`${albumKey}-title`)}
                          onMouseLeave={() => setHoveredText(null)}
                        >
                          {item.title}
                        </p>
                        <div className="carousel-album-price-container">
                          <span className="carousel-album-price">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {canNavigate && (
              <button
                onClick={nextSlide}
                disabled={isAnimating}
                className="carousel-nav-button next"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Upcoming Releases Section */}
      <div className="upcoming-releases-section">
        <UpcomingDetailPage addToRecentlyViewed={propAddToRecentlyViewed} />
      </div>

      {/* FAQ Section - MOVED BEFORE PRODUCT REVIEWS */}
      <div className="faq-section">
        <FAQSection />
      </div>

      {/* Product Reviews Section - MOVED AFTER FAQ */}
      <div className="product-reviews-section">
        <ProductReviews />
      </div>

      {/* Recently Viewed Section - VINYL REVIEWS CAROUSEL */}
      <div className="vinyl-reviews-section">
        <VinylReviewsCarousel />
      </div>

      {/* Recently Viewed Albums Section */}
      <div className="recently-viewed-albums-section">
        <RecentlyViewedSection onAlbumClick={handleRecommendationClick} />
      </div>

      {/* Footer Section */}
      <div className="footer-section">
        <Footer />
      </div>
    </div>
  );
};

export default ProductDetailPage;