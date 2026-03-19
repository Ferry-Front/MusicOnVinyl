export const addToRecentlyViewed = (album) => {
  // Get existing items from localStorage
  const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
  
  const newItem = {
    ...album,
    viewedAt: Date.now()
  };

  // Remove if already exists to avoid duplicates
  const filtered = recentlyViewed.filter(
    item => !(item.id === album.id && item.genreSlug === album.genreSlug)
  );
  
  // Add to beginning and limit to 12 items
  const updated = [newItem, ...filtered].slice(0, 12);
  
  // Save to localStorage
  localStorage.setItem('recentlyViewed', JSON.stringify(updated));
  
  // Dispatch custom event to update UI across components
  window.dispatchEvent(new CustomEvent('recentlyViewedUpdated'));
  
  return updated;
};

// Get recently viewed items
export const getRecentlyViewed = () => {
  return JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
};

// Clear all recently viewed
export const clearRecentlyViewed = () => {
  localStorage.removeItem('recentlyViewed');
  window.dispatchEvent(new CustomEvent('recentlyViewedUpdated'));
};