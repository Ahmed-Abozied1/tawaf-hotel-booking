export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Fetch single hotel by ID
export const fetchHotelById = async (hotelId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/hotels/detail/${hotelId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to fetch hotel');
    }
    
    return data.hotel;
  } catch (error) {
    // Avoid noisy error overlay in Next dev - let caller decide fallback
    return null;
  }
};

// Fetch hotels by city
export const fetchHotelsByCity = async (city, filters = {}) => {
  try {
    const queryParams = new URLSearchParams({
      city,
      page: filters.page || 1,
      limit: filters.limit || 1000,
      sort: filters.sort || 'rating',
      ...(filters.min_price && { min_price: filters.min_price }),
      ...(filters.max_price && { max_price: filters.max_price }),
      ...(filters.rating && { rating: filters.rating }),
      ...(filters.amenities && { amenities: filters.amenities.join(',') })
    });

    const response = await fetch(`${API_BASE_URL}/api/hotels?${queryParams}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to fetch hotels');
    }
    
    return data.hotels;
  } catch (error) {
    return [];
  }
};

// Fetch all hotels
export const fetchAllHotels = async (filters = {}) => {
  try {
    const queryParams = new URLSearchParams({
      page: filters.page || 1,
      limit: filters.limit || 1000,
      sort: filters.sort || 'rating',
      ...(filters.city && { city: filters.city }),
      ...(filters.min_price && { min_price: filters.min_price }),
      ...(filters.max_price && { max_price: filters.max_price }),
      ...(filters.rating && { rating: filters.rating }),
      ...(filters.amenities && { amenities: filters.amenities.join(',') })
    });

    const response = await fetch(`${API_BASE_URL}/api/hotels?${queryParams}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Failed to fetch hotels');
    }
    
    return data.hotels;
  } catch (error) {
    return [];
  }
};
