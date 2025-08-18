"use client";

import { useState, useContext } from "react";
import { useRouter } from "@/i18n/routing";
import classes from "./ModernHotelCard.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

import GeneralContext from "@/store/general-ctx";
import HotelDetailsContext from "@/store/hotel-details-ctx";
import HotelsContext from "@/store/hotels-ctx";

function ModernHotelCard({
  hotelObj,
  hotelId,
  image,
  imagesNumber,
  name,
  location,
  starsNumber,
  averageRating,
  reviewsNumber,
  cost,
  originalPrice,
  currentPrice,
}) {
  const { getHotelDetails } = useContext(HotelDetailsContext);
  const { searchFilters } = useContext(HotelsContext);
  const locale = useLocale();
  const router = useRouter();

  // تحديد اسم المدينة بناءً على الوجهة المحددة
  const getCityName = () => {
    const destination = searchFilters?.destination || "Makkah";
    if (destination === "Madinah") {
      return locale === "en" ? "Madinah" : "المدينة";
    }
    return locale === "en" ? "Makkah" : "مكة";
  };

  const handleCardClick = () => {
    getHotelDetails(hotelId);
    router.push(`/hotel/${hotelId}`);
  };

  const handleBookNowClick = (e) => {
    e.stopPropagation();
    getHotelDetails(hotelId);
    router.push("/hotel-booking");
  };

  const renderStars = () => {
    const stars = starsNumber && typeof starsNumber === 'number' ? starsNumber : 0;
    return Array.from({ length: 5 }, (_, index) => (
      <Image
        key={index}
        src="/icons/star.svg"
        alt="star"
        width="14"
        height="14"
        className={index < stars ? classes.starFilled : classes.starEmpty}
      />
    ));
  };

  const getFormattedCost = () => {
    // Use passed prices if available, otherwise calculate from cost
    if (originalPrice && currentPrice) {
      return {
        current: currentPrice,
        original: originalPrice
      };
    }
    
    const baseCost = cost && typeof cost === 'number' ? cost : 0;
    const discountedPrice = Math.floor(baseCost * 0.85);
    return {
      current: discountedPrice,
      original: baseCost
    };
  };

  const prices = getFormattedCost();

  return (
    <div className={classes.main} onClick={handleCardClick}>
      {/* Image Section */}
      <div className={classes.imageContainer}>
        <Image
          src={image || "/images/placeholder-hotel.jpg"}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={classes.image}
        />
        
        {/* Price Badge */}
        <div className={classes.priceBadge}>
          <span className={classes.currentPrice}>
            {prices.current} {locale === "en" ? "SAR" : "ريال"}
          </span>
          {prices.original > prices.current && (
            <span className={classes.originalPrice}>
              {prices.original} {locale === "en" ? "SAR" : "ريال"}
            </span>
          )}
        </div>


      </div>

      {/* Content Section */}
      <div className={classes.content}>
        <div className={classes.header}>
          <h3 className={classes.hotelName}>{name}</h3>
          <div className={classes.starsContainer}>
            {renderStars()}
          </div>
        </div>

        <div className={classes.locationContainer}>
          <Image 
            src="/icons/location.svg" 
            alt="location" 
            width="16" 
            height="16" 
            className={classes.locationIcon}
          />
          <span className={classes.locationText}>{location}</span>
        </div>

        {/* Price and Book Button Section */}
        <div className={classes.priceAndBookSection}>
          <div className={classes.priceInfo}>
            <div className={classes.priceDisplay}>
              <div className={classes.priceRow}>
                <span className={classes.currentPrice}>
                  {prices.current} {locale === "en" ? "SAR" : "ريال"}
                </span>
                <span className={classes.perNight}>
                  {locale === "en" ? "/night" : "/ليلة"}
                </span>
              </div>
              {prices.original > prices.current && (
                <span className={classes.originalPrice}>
                  {prices.original} {locale === "en" ? "SAR" : "ريال"}
                </span>
              )}
            </div>
          </div>
          
          <button
            className={classes.bookNowButton}
            onClick={handleBookNowClick}
          >
            {locale === "en" ? "Book Now" : "احجز الآن"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModernHotelCard;