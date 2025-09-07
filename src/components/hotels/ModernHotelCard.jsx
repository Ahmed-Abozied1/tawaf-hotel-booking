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
    router.push(`/hotel/${hotelId}`);
  };

  const renderStars = () => {
    // Prefer admin-provided stars on the hotel object; broaden fallbacks
    const preferredRaw = (hotelObj?.stars ?? hotelObj?.starsNumber ?? starsNumber);
    // Normalize to an integer between 0 and 5
    const rawStars = (preferredRaw !== undefined && preferredRaw !== null) ? preferredRaw : 0;
    const normalizedStars = Math.min(5, Math.max(0, Math.round(Number(rawStars) || 0)));
    return Array.from({ length: 5 }, (_, index) => (
      <Image
        key={index}
        src="/icons/star.svg"
        alt="star"
        width="14"
        height="14"
        className={index < normalizedStars ? classes.starFilled : classes.starEmpty}
      />
    ));
  };

  // Compute consistent location display from hotel object to avoid prop mismatch
  const locationTextComputed = (() => {
    const cityLabel = (hotelObj?.city === 'makkah')
      ? (locale === 'en' ? 'Makkah' : 'مكة')
      : (locale === 'en' ? 'Madinah' : 'المدينة');
    const addressText = hotelObj?.[`address_${locale}`] || hotelObj?.address_en || hotelObj?.address_ar || '';
    return addressText ? `${cityLabel} , ${addressText}` : cityLabel;
  })();

  const getFormattedCost = () => {
    const current = (typeof currentPrice === 'number') ? currentPrice : (hotelObj?.discountedPrice ?? hotelObj?.originalPrice ?? 0);
    const original = (typeof originalPrice === 'number') ? originalPrice : (hotelObj?.originalPrice ?? current);
    return { current, original };
  };

  const prices = getFormattedCost();

  return (
    <div className={classes.main} onClick={handleCardClick}>
      {/* Image Section */}
      <div className={classes.imageContainer}>
        <img
          src={image || "/images/placeholder-hotel.jpg"}
          alt={name}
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
          <span className={classes.locationText}>{locationTextComputed}</span>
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