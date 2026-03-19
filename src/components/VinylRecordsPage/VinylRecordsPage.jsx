import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './VinylRecords.css';

const VinylRecordsPage = ({ genreData, genreName, genreSlug}) => {
  const [filters, setFilters] = useState({
    artists: [],
    genres: [],
    availabilities: [],
    priceFrom: '',
    priceTo: ''
  });

  const [viewMode, setViewMode] = useState('grid');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [sortBy, setSortBy] = useState('date-new-old');

  // Reset filters when genre changes
  useEffect(() => {
    setFilters({
      artists: [],
      genres: [],
      availabilities: [],
      priceFrom: '',
      priceTo: ''
    });
  }, [genreName]);

  const handleFilterChange = (type, value) => {
    if (type === 'priceFrom' || type === 'priceTo') {
      setFilters(prev => ({ ...prev, [type]: value }));
    } else {
      setFilters(prev => {
        const currentArray = prev[type];
        const isSelected = currentArray.includes(value);

        if (isSelected) {
          return {
            ...prev,
            [type]: currentArray.filter(item => item !== value)
          };
        } else {
          return {
            ...prev,
            [type]: [...currentArray, value]
          };
        }
      });
    }
  };

  const clearAllFilters = () => {
    setFilters({
      artists: [],
      genres: [],
      availabilities: [],
      priceFrom: '',
      priceTo: ''
    });
  };

  const resetPriceFilter = () => {
    setFilters(prev => ({ ...prev, priceFrom: '', priceTo: '' }));
  };

  const getPriceNum = (str) => {
    return parseFloat(str.replace(/[^\d,.-]/g, '').replace(',', '.')) || 0;
  };

  const getHighestPrice = () => {
    return Math.max(...genreData.map(record => getPriceNum(record.price)));
  };

  const getUniqueValues = (key) => {
    return [...new Set(genreData.map(record => record[key]))].filter(Boolean);
  };

  const getActiveFilters = () => {
    const active = [];

    filters.artists.forEach(artist => {
      active.push({ type: 'artists', label: `Artist: ${artist}`, value: artist });
    });

    filters.genres.forEach(genre => {
      active.push({ type: 'genres', label: `Genre: ${genre}`, value: genre });
    });

    filters.availabilities.forEach(availability => {
      const displayName = availability === 'in-stock' ? 'In Stock' :
        availability === 'pre-order' ? 'Pre-Order' : 'Sold Out';
      active.push({ type: 'availabilities', label: `Availability: ${displayName}`, value: availability });
    });

    if (filters.priceFrom) {
      active.push({ type: 'priceFrom', label: `From: €${filters.priceFrom}`, value: filters.priceFrom });
    }

    if (filters.priceTo) {
      active.push({ type: 'priceTo', label: `To: €${filters.priceTo}`, value: filters.priceTo });
    }

    return active;
  };

  const removeFilter = (type, value) => {
    if (type === 'priceFrom' || type === 'priceTo') {
      setFilters(prev => ({ ...prev, [type]: '' }));
    } else {
      setFilters(prev => ({
        ...prev,
        [type]: prev[type].filter(item => item !== value)
      }));
    }
  };

  const filteredRecords = genreData.filter(record => {
    // Artist filter
    if (filters.artists.length > 0 && !filters.artists.includes(record.artist)) {
      return false;
    }

    // Genre filter
    if (filters.genres.length > 0 && !filters.genres.includes(record.genre)) {
      return false;
    }

    // Availability filter
    if (filters.availabilities.length > 0 && !filters.availabilities.includes(record.availability)) {
      return false;
    }

    // Price filter
    const price = getPriceNum(record.price);
    if (filters.priceFrom && price < parseFloat(filters.priceFrom)) return false;
    if (filters.priceTo && price > parseFloat(filters.priceTo)) return false;

    return true;
  });

  const sortedRecords = [...filteredRecords].sort((a, b) => {
    switch (sortBy) {
      case 'price-high-low':
        return getPriceNum(b.price) - getPriceNum(a.price);
      case 'price-low-high':
        return getPriceNum(a.price) - getPriceNum(b.price);
      case 'date-old-new':
        return a.id - b.id;
      default:
        return b.id - a.id;
    }
  });

  // Display all records (no pagination) - limit to 26 records
  const displayRecords = sortedRecords.slice(0, 26);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setActiveDropdown(null);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const toggleDropdown = (dropdownName, event) => {
    event.stopPropagation();
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const handleCheckboxClick = (event, type, value) => {
    event.stopPropagation();
    handleFilterChange(type, value);
  };

  function AlbumCard(props) {
    const {
      id,
      artist,
      title,
      price,
      originalPrice,
      image,
      hoverImage,
      tags = [],
      availability,
      description,
      viewMode
    } = props;

    const [isHovered, setIsHovered] = useState(false);

    const cardContent = (
      <>
        <div
          className={`album-image-container ${viewMode === 'list' ? 'horizontal-image-container' : ''}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {availability === 'pre-order' && (
            <div className={viewMode === 'list' ? '--tag' : 'vinyl-pre-order-tag'}>Pre-Order</div>
          )}
          {availability === 'sold-out' && (
            <div className={viewMode === 'list' ? '--tag' : 'vinyl-sold-out-tag'}>Sold Out</div>
          )}
          <img
            src={image}
            alt={`${artist} - ${title}`}
            className={`album-image main-image ${isHovered && hoverImage ? 'fade-out' : ''}`}
          />
          {hoverImage && (
            <img
              src={hoverImage}
              alt={`${artist} - ${title} (hover)`}
              className={`album-image hover-image ${isHovered ? 'fade-in' : ''}`}
              style={{ display: isHovered ? 'block' : 'none' }}
            />
          )}
          {tags.map((tag, i) => (
            <div key={i} className={`vinyl-album-tag vinyl-album-tag-${tag.type}`}>
              {tag.text}
            </div>
          ))}
        </div>
        <div className={`album-info ${viewMode === 'list' ? 'album-info-list horizontal-info' : ''}`}>
          <h3 className={`vinyl-artist-name ${viewMode === 'list' ? 'horizontal-artist' : ''}`}>{artist}</h3>
          <p className={`vinyl-album-title ${viewMode === 'list' ? 'horizontal-title' : ''}`}>{title}</p>
          {viewMode === 'list' && description && (
            <p className="vinyl-album-description horizontal-description">{description}</p>
          )}
          <div className={`album-price ${viewMode === 'list' ? 'horizontal-price' : ''}`}>
            <span className="vinyl-current-price">{price}</span>
            {originalPrice && (
              <span className="vinyl-original-price">{originalPrice}</span>
            )}
          </div>
        </div>
      </>
    );

    if (viewMode === 'list') {
      return (
        <Link to={`/product/${genreSlug}/${id}`} className="album-card-list horizontal-card">
          {cardContent}
        </Link>
      );
    }

    return (
      <Link to={`/product/${genreSlug}/${id}`} className="album-card">
        <div className="album-container">
          {cardContent}
        </div>
      </Link>
    );
  }

  const activeFilters = getActiveFilters();

  return (
    <div className="vinyl-page">
      <div className="breadcrumb">
        <div className="container">
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <span className="nav-separator">›</span>
            <span className="nav-current">{genreName}</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <h1 className="vinyl-page-title">{genreName}</h1>

        <div className="controls">
          <div className="controls-left">
            <div className="view-controls">
              <div className="view-toggle">
                <button
                  className={`vinyl-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <i className="fas fa-th"></i>
                </button>
                <button
                  className={`vinyl-view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <i className="fas fa-list"></i>
                </button>
              </div>
            </div>

            <div className="filters">
              <span className="vinyl-filter-label">Filter:</span>

              {/* Price Filter */}
              <div className="filter-dropdown">
                <div
                  className="vinyl-filter-select"
                  onClick={(e) => toggleDropdown('price', e)}
                >
                  <span>Price</span>
                  <i className={`fas ${activeDropdown === 'price' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
                {activeDropdown === 'price' && (
                  <div className="dropdown-content price-dropdown">
                    <div className="vinyl-price-dropdown-content">
                      <div className="vinyl-price-header">
                        <span>The highest price is €{getHighestPrice().toFixed(2)}</span>
                        <button className="vinyl-reset-btn" onClick={resetPriceFilter}>
                          Reset
                        </button>
                      </div>
                      <div className="price-inputs">
                        <div className="price-input-group">
                          <span>€</span>
                          <input
                            type="number"
                            placeholder="From"
                            className="vinyl-price-input"
                            value={filters.priceFrom}
                            onChange={e => handleFilterChange('priceFrom', e.target.value)}
                            onClick={e => e.stopPropagation()}
                          />
                        </div>
                        <span className="vinyl-price-separator">—</span>
                        <div className="price-input-group">
                          <span>€</span>
                          <input
                            type="number"
                            placeholder="To"
                            className="vinyl-price-input"
                            value={filters.priceTo}
                            onChange={e => handleFilterChange('priceTo', e.target.value)}
                            onClick={e => e.stopPropagation()}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Genre Filter */}
              <div className="filter-dropdown">
                <div
                  className="vinyl-filter-select"
                  onClick={(e) => toggleDropdown('genre', e)}
                >
                  <span>Genre</span>
                  <i className={`fas ${activeDropdown === 'genre' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
                {activeDropdown === 'genre' && (
                  <div className="dropdown-content">
                    <div className="vinyl-dropdown-header">
                      <span>{filters.genres.length} selected</span>
                      <button className="vinyl-reset-btn" onClick={() => setFilters(prev => ({ ...prev, genres: [] }))}>
                        Reset
                      </button>
                    </div>
                    {getUniqueValues('genre').map(genre => (
                      <div
                        key={genre}
                        className="vinyl-dropdown-option"
                        onClick={(e) => handleCheckboxClick(e, 'genres', genre)}
                      >
                        <input
                          type="checkbox"
                          className="vinyl-checkbox"
                          checked={filters.genres.includes(genre)}
                          onChange={() => { }}
                        />
                        <span>{genre} ({genreData.filter(r => r.genre === genre).length})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Artist Filter */}
              <div className="filter-dropdown">
                <div
                  className="vinyl-filter-select"
                  onClick={(e) => toggleDropdown('artist', e)}
                >
                  <span>Artist</span>
                  <i className={`fas ${activeDropdown === 'artist' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
                {activeDropdown === 'artist' && (
                  <div className="dropdown-content">
                    <div className="vinyl-dropdown-header">
                      <span>{filters.artists.length} selected</span>
                      <button className="vinyl-reset-btn" onClick={() => setFilters(prev => ({ ...prev, artists: [] }))}>
                        Reset
                      </button>
                    </div>
                    {getUniqueValues('artist').map(artist => (
                      <div
                        key={artist}
                        className="vinyl-dropdown-option"
                        onClick={(e) => handleCheckboxClick(e, 'artists', artist)}
                      >
                        <input
                          type="checkbox"
                          className="vinyl-checkbox"
                          checked={filters.artists.includes(artist)}
                          onChange={() => { }}
                        />
                        <span>{artist} ({genreData.filter(r => r.artist === artist).length})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Availability Filter */}
              <div className="filter-dropdown">
                <div
                  className="vinyl-filter-select"
                  onClick={(e) => toggleDropdown('availability', e)}
                >
                  <span>Availability</span>
                  <i className={`fas ${activeDropdown === 'availability' ? 'fa-angle-up' : 'fa-angle-down'}`}></i>
                </div>
                {activeDropdown === 'availability' && (
                  <div className="dropdown-content">
                    <div className="vinyl-dropdown-header">
                      <span>{filters.availabilities.length} selected</span>
                      <button className="vinyl-reset-btn" onClick={() => setFilters(prev => ({ ...prev, availabilities: [] }))}>
                        Reset
                      </button>
                    </div>
                    {['in-stock', 'pre-order', 'sold-out'].map(availability => {
                      const displayName = availability === 'in-stock' ? 'In Stock' :
                        availability === 'pre-order' ? 'Pre‑Order' : 'Sold Out';
                      return (
                        <div
                          key={availability}
                          className="vinyl-dropdown-option"
                          onClick={(e) => handleCheckboxClick(e, 'availabilities', availability)}
                        >
                          <input
                            type="checkbox"
                            className="vinyl-checkbox"
                            checked={filters.availabilities.includes(availability)}
                            onChange={() => { }}
                          />
                          <span>{displayName} ({genreData.filter(r => r.availability === availability).length})</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="controls-right">
            <div className="sort">
              <span className="vinyl-sort-label">Sort by:</span>
              <select
                className="vinyl-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date-new-old">Date, new to old</option>
                <option value="date-old-new">Date, old to new</option>
                <option value="price-low-high">Price, low to high</option>
                <option value="price-high-low">Price, high to low</option>
              </select>
            </div>
            <span className="vinyl-product-count">
              {displayRecords.length} of {genreData.length} products
            </span>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="active-filters">
            {activeFilters.map((f, i) => (
              <div key={i} className="vinyl-filter-pill">
                <span>{f.label}</span>
                <button
                  onClick={() => removeFilter(f.type, f.value)}
                  className="vinyl-filter-pill-remove"
                  aria-label={`Remove ${f.label}`}
                >
                  ×
                </button>
              </div>
            ))}
            {activeFilters.length > 0 && (
              <button
                onClick={clearAllFilters}
                className="vinyl-clear-all"
              >
                Clear all
              </button>
            )}
          </div>
        )}

        <div className={`products ${viewMode === 'list' ? 'list-view' : ''}`}>
          {displayRecords.map(record => (
            <AlbumCard
              key={record.id}
              {...record}
              viewMode={viewMode}
            />
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="vinyl-content-section">
        <div className="content-inner">
          <div className="content-block">
            <h2>The Timeless Charm of Pop Music on Vinyl</h2>
            <p>Pop music has always been a defining sound of generations. From the catchy tunes of boybands to the soulful melodies of icons like Gloria Estefan and Barry Manilow, pop music has captivated audiences worldwide. The resurgence of vinyl records brings these classic and modern pop sounds to life in a way digital formats simply can't match. The warmth and richness of sound on a vinyl record create an immersive experience, connecting you to the music in a uniquely tangible way. Whether you're a fan of Modern Talking's synth-driven beats or the timeless rock-and-roll of Elvis Presley, our collection of Pop Music vinyl records offers something for every listener.</p>
          </div>

          <div className="content-block">
            <h2>Why Vinyl Records Elevate Your Pop Music Experience</h2>
            <p>Vinyl records offer a sensory experience that goes beyond just listening. There's something magical about the ritual of sliding a record out of its sleeve, placing it on the turntable, and gently dropping the needle. As the first notes of a Pop classic like Barry Manilow's hits or the vibrant beats of a boyband anthem fill the room, you're not just hearing the music; you're feeling it. Music on Vinyl brings out nuances and warmth in pop music that digital formats often overlook. This physical connection to the music makes vinyl an essential medium for true pop music enthusiasts.</p>
          </div>

          <div className="content-block">
            <h2>Celebrating Pop Icons: From Gloria Estefan to Elvis Presley</h2>
            <p>Our Music on Vinyl collection pays homage to pop music legends. Artists like Gloria Estefan, with her electrifying blend of Latin and pop rhythms, and Elvis Presley, the King of Rock and Roll, have shaped the landscape of pop music. Their vinyl records are not just musical journeys but pieces of history. Owning these records is like having a piece of pop music heritage in your home. Each spin on the turntable takes you back in time, reliving the moments that these iconic artists defined.</p>
          </div>

          <div className="content-block">
            <h2>The Resurgence of Vinyl in Modern Pop Music</h2>
            <p>In an age where digital music dominates, the revival of vinyl records, especially in the pop genre, is a testament to their timeless appeal. Modern Talking, with their catchy Euro-disco beats, is experiencing a renaissance among vinyl enthusiasts. New releases and reissues on vinyl are seeing a surge, with fans eager to experience modern pop music with the rich, authentic sound that only vinyl can provide. This resurgence is not just about nostalgia; it's about recognizing vinyl's unparalleled ability to convey the essence of pop music.</p>
          </div>

          <div className="content-block">
            <h2>Building Your Pop Music Vinyl Collection</h2>
            <p>Starting or expanding your pop music vinyl collection can be an exciting journey. Whether you're drawn to the classic hits of boybands, the romantic ballads of Barry Manilow, or the revolutionary sound of Elvis Presley, there's a vinyl record that will resonate with you. Our collection offers a diverse range of Pop Music vinyl records, carefully curated to cater to both seasoned collectors and new enthusiasts. With detailed liner notes, high-quality pressings, and stunning album art, each record is a treasure to be cherished.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VinylRecordsPage;