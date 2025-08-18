"use client";

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from "react";
import { hotelsData } from "@/data/hotels";

const HotelsContext = createContext();

export const useHotels = () => {
  const context = useContext(HotelsContext);
  if (!context) {
    throw new Error("useHotels must be used within a HotelsContextProvider");
  }
  return context;
};

export const HotelsContextProvider = ({ children, stayDetails }) => {
  const [searchResults, setSearchResults] = useState([]);
  const [loadingResults, setLoadingResults] = useState(false);
  const [loadingMoreResults, setLoadingMoreResults] = useState(false);
  const [currentResultsPage, setCurrentResultsPage] = useState(0);
  const [totalResultsNumber, setTotalResultsNumber] = useState(0);
  const [totalResultsPages, setTotalResultsPages] = useState(0);
  const [isJustFiltered, setIsJustFiltered] = useState(false);
  const [allAmenities, setAllAmenities] = useState([]);
  const [searchFilters, setSearchFilters] = useState({
    destination: "Makkah",
    minPrice: 65,
    maxPrice: 10000,
    rating: 1,
    amenities: [],
  });

  const destinationFilterRef = useRef(searchFilters.destination);

  useEffect(() => {
    fetchAllAmenities();
    if (stayDetails?.destination) {
      handleAddSearchFilter("destination", stayDetails.destination, true);
    }
  }, [stayDetails?.destination]);

  const fetchAllAmenities = async () => {
    // Use local amenities data instead of API call
    const amenities = [
      { id: 1, name: "wifi", name_ar: "واي فاي مجاني", name_en: "Free WiFi" },
      { id: 2, name: "pool", name_ar: "مسبح", name_en: "Swimming Pool" },
      { id: 3, name: "parking", name_ar: "موقف سيارات", name_en: "Parking" },
      { id: 4, name: "restaurant", name_ar: "مطعم", name_en: "Restaurant" },
      { id: 5, name: "gym", name_ar: "صالة رياضية", name_en: "Gym" },
      { id: 6, name: "room_service", name_ar: "خدمة الغرف", name_en: "Room Service" },
      { id: 7, name: "haram_shuttle", name_ar: "خدمة التوصيل للحرم", name_en: "Haram Shuttle Service" },
    ];
    setAllAmenities(amenities);
  };

  const handleSearchHotels = useCallback(async (page = 1) => {
    if (isJustFiltered || page === 1) {
      setSearchResults([]);
      setCurrentResultsPage(0);
      setTotalResultsNumber(0);
      setTotalResultsPages(0);
    }

    setLoadingResults(page === 1 ? true : false);
    setLoadingMoreResults(page > 1 ? true : false);

    try {
      // Filter hotels based on search criteria using local data
      let filteredHotels = hotelsData.filter(hotel => {
        // Filter by destination
        if (hotel.city.toLowerCase() !== destinationFilterRef.current.toLowerCase()) {
          return false;
        }

        // Filter by price range
        if (hotel.currentPrice < searchFilters.minPrice || hotel.currentPrice > searchFilters.maxPrice) {
          return false;
        }

        // Filter by rating
        if (hotel.starsNumber < searchFilters.rating) {
          return false;
        }

        // Filter by amenities
        if (searchFilters.amenities.length > 0) {
          const hasAllAmenities = searchFilters.amenities.every(amenity => 
            hotel.amenities.includes(amenity)
          );
          if (!hasAllAmenities) {
            return false;
          }
        }

        return true;
      });

      // Simulate pagination
      const itemsPerPage = 6;
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const paginatedHotels = filteredHotels.slice(startIndex, endIndex);

      setSearchResults((prev) => page === 1 ? paginatedHotels : [...prev, ...paginatedHotels]);
      setCurrentResultsPage(page);
      setTotalResultsNumber(filteredHotels.length);
      setTotalResultsPages(Math.ceil(filteredHotels.length / itemsPerPage));

    } catch (error) {
      console.error("Error searching hotels:", error);
    } finally {
      setLoadingResults(false);
      setLoadingMoreResults(false);
      setIsJustFiltered(false);
    }
  }, [searchFilters, isJustFiltered]);

  const handleAddSearchFilter = useCallback((
    filterKey,
    filterValue,
    isFirstInvoked = false
  ) => {
    const newFilters = { ...searchFilters };
    newFilters[filterKey] = filterValue;

    setSearchFilters(newFilters);
    destinationFilterRef.current = newFilters.destination;
    setIsJustFiltered(true);

    // To search automatically for hotels with the current stayDetails destination and going to the hotels page
    if (isJustFiltered && isFirstInvoked) handleSearchHotels();
  }, [searchFilters, isJustFiltered, handleSearchHotels]);

  const context = {
    isJustFiltered,
    searchFilters,
    allAmenities,
    searchResults,
    loadingResults,
    loadingMoreResults,
    currentResultsPage,
    totalResultsNumber,
    totalResultsPages,
    // * METHODS:
    addSearchFilter: handleAddSearchFilter,
    handleSearchHotels,
  };

  return (
    <HotelsContext.Provider value={context}>{children}</HotelsContext.Provider>
  );
}

export default HotelsContext;
