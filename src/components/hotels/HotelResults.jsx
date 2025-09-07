import { useContext, useState, useEffect, useRef, useCallback } from "react";
import classes from "./HotelResults.module.css";
import { useLocale } from "next-intl";
import Loader from "@/components/general/Loader";
import LoadingState from "@/components/general/LoadingState";
import { SkeletonLoader, HotelCardSkeleton } from "@/components/general/loading";

import ModernHotelCard from "./ModernHotelCard";
import HotelsContext from "@/store/hotels-ctx";

function HotelResults({ results, onShowMoreClick, isLoadingResults }) {
  const {
    currentResultsPage,
    totalResultsNumber,
    totalResultsPages,
    handleSearchHotels,
    loadingMoreResults,
    searchFilters,
  } = useContext(HotelsContext);
  const locale = useLocale();
  
  const [displayedHotels, setDisplayedHotels] = useState(4);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const observerRef = useRef();
  const lastHotelRef = useRef();

  // Reset displayed hotels when results change
  useEffect(() => {
    setDisplayedHotels(4);
  }, [results]);

  // Intersection Observer for infinite scroll
  const lastHotelElementRef = useCallback(node => {
    if (isLoadingMore) return;

    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const totalHotels = Array.isArray(results) ? results.length : 0;
        if (displayedHotels < totalHotels) {
          handleLoadMore();
        }
      }
    });

    if (node) observerRef.current.observe(node);
  }, [isLoadingMore, displayedHotels, searchFilters]);

  const handleLoadMore = async () => {
    setIsLoadingMore(true);
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 800));
    setDisplayedHotels(prev => prev + 4);
    setIsLoadingMore(false);
  };

  if (isLoadingResults) {
    return (
      <div className={classes.hotelResults}>
        <div className={classes.hotelCardsContainer}>
          <HotelCardSkeleton />
          <HotelCardSkeleton />
          <HotelCardSkeleton />
          <HotelCardSkeleton />
        </div>
        <LoadingState 
          isLoading={true}
          loadingText={locale === "en" ? "Loading hotels..." : "جاري تحميل الفنادق..."}
          size="large"
          color="primary"
        />
      </div>
    );
  }

  if (!results || results.length === 0) {
    return (
      <div className={classes.hotelResults}>
        <div className={classes.hotelCardsContainer}>
          <div className={classes.noResults}>
            <div>
              <p>{locale === "en" ? "No hotels to display" : "لا يوجد فنادق لعرضها"}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Get hotels to show
  const hotelsToShow = results.slice(0, displayedHotels);

  return (
    <div className={classes.hotelResults}>
      <div className={classes.hotelCardsContainer}>
        {hotelsToShow.map((hotel, index) => {
          const imageUrl = Array.isArray(hotel.images)
            ? (hotel.images[0] || '/images/placeholder-hotel.jpg')
            : (typeof hotel.mainImage === 'string' && hotel.mainImage.trim() !== ''
              ? hotel.mainImage
              : '/images/placeholder-hotel.jpg');

          const imagesCount = Array.isArray(hotel.images) ? hotel.images.length : (hotel.mainImage ? 1 : 0);

          // Add ref to last hotel for intersection observer
          if (index === hotelsToShow.length - 1) {
            const cityLabel = hotel.city === 'makkah' ? (locale==='en'?'Makkah':'مكة') : (locale==='en'?'Madinah':'المدينة');
            const addressText = hotel[`address_${locale}`] || hotel.address_en || hotel.address_ar || '';
            const locationText = addressText ? `${cityLabel} , ${addressText}` : cityLabel;
            return (
              <div key={hotel.id || index} ref={lastHotelElementRef}>
                <ModernHotelCard
                  hotelObj={hotel}
                  hotelId={hotel.id}
                  image={imageUrl}
                  imagesNumber={imagesCount}
                  name={hotel[`name_${locale}`] || hotel.name_en || hotel.name_ar}
                  location={locationText}
                  starsNumber={hotel.stars || 0}
                  amenitiesNumber={Array.isArray(hotel.amenities) ? hotel.amenities.length : 0}
                  averageRating={hotel.rating || 0}
                  reviewsNumber={hotel.reviewsCount || 0}
                  originalPrice={hotel.originalPrice}
                  currentPrice={hotel.discountedPrice ?? hotel.originalPrice}
                />
              </div>
            );
          }

          return (
            (() => {
              const cityLabel = hotel.city === 'makkah' ? (locale==='en'?'Makkah':'مكة') : (locale==='en'?'Madinah':'المدينة');
              const addressText = hotel[`address_${locale}`] || hotel.address_en || hotel.address_ar || '';
              const locationText = addressText ? `${cityLabel} , ${addressText}` : cityLabel;
              return (
                <ModernHotelCard
                  key={hotel.id || index}
                  hotelObj={hotel}
                  hotelId={hotel.id}
                  image={imageUrl}
                  imagesNumber={imagesCount}
                  name={hotel[`name_${locale}`] || hotel.name_en || hotel.name_ar}
                  location={locationText}
                  starsNumber={hotel.stars || 0}
                  amenitiesNumber={Array.isArray(hotel.amenities) ? hotel.amenities.length : 0}
                  averageRating={hotel.rating || 0}
                  reviewsNumber={hotel.reviewsCount || 0}
                  originalPrice={hotel.originalPrice}
                  currentPrice={hotel.discountedPrice ?? hotel.originalPrice}
                />
              );
            })()
          );
        })}

        {/* Thin loading indicator */}
        {isLoadingMore && (
          <LoadingState 
            isLoading={true}
            loadingText={locale === "en" ? "Loading more hotels..." : "جاري تحميل المزيد من الفنادق..."}
            size="small"
            color="primary"
          />
        )}
        
        {/* Show original loading for API results */}
        {loadingMoreResults && <Loader />}
      </div>
    </div>
  );
}

export default HotelResults;