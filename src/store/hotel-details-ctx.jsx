"use client";

import React, { useState, useContext, useEffect, useRef, useCallback } from "react";
import { getHotelById } from "@/data/hotels";
import axios from "axios";

import GeneralContext from "@/store/general-ctx";

const HotelDetailsContext = React.createContext({
  hotelDetails: null,
  isFavourited: false,
  hotelReviews: null,
  // * METHODS:
  getHotelDetails: (hotelId) => {},
  toggleHotelToFavourites: () => {},
  getHotelReviews: (hotelId, page) => {},
});

export function HotelDetailsContextProvider({ children }) {
  const { addFavourite, removeFavourite, favourites } =
    useContext(GeneralContext);
  const [isFavourited, setIsFavourited] = useState(false);
  const [hotelDetails, setHotelDetails] = useState(null);
  const [hotelReviews, setHotelReviews] = useState(null);
  
  // Use ref to track if component is mounted
  const isMountedRef = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Define all functions first
  const confirmHotelIsFavourited = (hotelId) => {
    if (!isMountedRef.current) return;
    const isFaved = favourites.findIndex((fav) => fav.id === hotelId) !== -1;
    setIsFavourited(isFaved);
  };

  const getHotelReviews = useCallback(async (hotelId, page = 1) => {
    // Always use mock data for now to prevent API errors
    console.log("Using mock data for hotel reviews");
    
    if (isMountedRef.current) {
      setHotelReviews({
        customerreviews: [
          {
            id: 1,
            name: "أحمد محمد",
            rate: 5,
            description: "فندق ممتاز وخدمة رائعة",
            image: "/images/reviewer.jpeg"
          },
          {
            id: 2,
            name: "Sarah Johnson",
            rate: 4,
            description: "Great hotel with excellent amenities",
            image: "/images/reviewer-0.jpeg"
          },
          {
            id: 3,
            name: "محمد علي",
            rate: 5,
            description: "خدمة ممتازة وموقع رائع",
            image: "/images/reviewer.jpeg"
          }
        ],
        msg: {
          current_page: 1,
          total_pages: 1
        }
      });
    }
    
    // Commented out API call to prevent errors
    /*
    try {
      // Check if API base URL is available
      if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
        console.log("API base URL not available, using mock data");
        // Return mock data instead of making API call
        if (isMountedRef.current) {
          setHotelReviews({
            customerreviews: [
              {
                id: 1,
                name: "أحمد محمد",
                rate: 5,
                description: "فندق ممتاز وخدمة رائعة",
                image: "/images/reviewer.jpeg"
              },
              {
                id: 2,
                name: "Sarah Johnson",
                rate: 4,
                description: "Great hotel with excellent amenities",
                image: "/images/reviewer-0.jpeg"
              },
              {
                id: 3,
                name: "محمد علي",
                rate: 5,
                description: "خدمة ممتازة وموقع رائع",
                image: "/images/reviewer.jpeg"
              }
            ],
            msg: {
              current_page: 1,
              total_pages: 1
            }
          });
        }
        return;
      }

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/customerreviews/${hotelId}?page=${page}`
      );

      if (isMountedRef.current) {
        setHotelReviews(response.data);
      }
    } catch (error) {
      console.error("Error fetching hotel reviews:", error);
      if (isMountedRef.current) {
        setHotelReviews({
          customerreviews: [
            {
              id: 1,
              name: "أحمد محمد",
              rate: 5,
              description: "فندق ممتاز وخدمة رائعة",
              image: "/images/reviewer.jpeg"
            },
            {
              id: 2,
              name: "Sarah Johnson",
              rate: 4,
              description: "Great hotel with excellent amenities",
              image: "/images/reviewer-0.jpeg"
            },
            {
              id: 3,
              name: "محمد علي",
              rate: 5,
              description: "خدمة ممتازة وموقع رائع",
              image: "/images/reviewer.jpeg"
            }
          ],
          msg: {
            current_page: 1,
            total_pages: 1
          }
        });
      }
    }
    */
  }, []);

  const handleFetchHotelDetails = useCallback(async (hotelId) => {
    try {
      // Try to fetch from API first
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/hotels?hotel_id=${hotelId}`
        );
        
        if (response.data.success && response.data.hotels.length > 0) {
          const hotelData = response.data.hotels[0];
          
          if (isMountedRef.current) {
            setHotelDetails(hotelData);
          }
          
          // Store hotel details in localStorage
          localStorage.setItem("hotelDetails", JSON.stringify(hotelData));
          confirmHotelIsFavourited(hotelId);
          return;
        }
      } catch (apiError) {
        console.log("API not available, using mock data:", apiError.message);
      }
      
      // Fallback to mock data
      const data = getHotelById(hotelId);
      
      if (isMountedRef.current) {
        setHotelDetails(data);
      }
      
      // Store hotel details in localStorage
      if (data) {
        localStorage.setItem("hotelDetails", JSON.stringify(data));
        confirmHotelIsFavourited(hotelId);
      }
    } catch (error) {
      console.error("Error fetching hotel details:", error);
    }
  }, []);

  const handleToggleHotelToFavourites = useCallback(() => {
    if (!hotelDetails) return;

    if (isFavourited) {
      removeFavourite(hotelDetails.id);
    } else {
      addFavourite(hotelDetails);
    }

    if (isMountedRef.current) {
      setIsFavourited((prev) => !prev);
    }
  }, [hotelDetails, isFavourited, addFavourite, removeFavourite]);

  // Context value
  const contextValue = {
    hotelDetails,
    isFavourited,
    hotelReviews,
    getHotelDetails: handleFetchHotelDetails,
    toggleHotelToFavourites: handleToggleHotelToFavourites,
    getHotelReviews,
  };

  return (
    <HotelDetailsContext.Provider value={contextValue}>
      {children}
    </HotelDetailsContext.Provider>
  );
}

export default HotelDetailsContext; 