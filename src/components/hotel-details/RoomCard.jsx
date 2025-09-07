"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import Image from "next/image";
import classes from "./RoomCard.module.css";
import BookingModal from "./BookingModal";

function RoomCard({ room, hotel }) {
  const locale = useLocale();
  const [isLoading, setIsLoading] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Price fallbacks to support different room data shapes
  const currencyLabel = locale === "en" ? "SAR" : "ريال";
  const originalPriceVal =
    room?.originalPrice ?? room?.original_price ?? null;
  const currentPriceVal =
    room?.currentPrice ?? room?.price ?? null;

  const handleBooking = async () => {
    setShowBooking(true);
  };

  // Get room image - use first image from room.images array or fallback
  const roomImages = room?.images && Array.isArray(room.images) && room.images.length > 0 
    ? room.images 
    : ["/images/placeholder-hotel.jpg"];
  const roomImage = roomImages[0];
  const hasMultipleImages = roomImages.length > 1;
  
  // Handle image error fallback
  const handleImageError = () => {
    setImageLoading(false);
  };

  return (
    <div className={classes.card}>
      {/* Room Image */}
      <div className={classes.imageContainer}>
        {imageLoading && (
          <div className={classes.imageLoader}>
            <div className={classes.spinner}></div>
          </div>
        )}
        <Image
          src={roomImage}
          alt={room[`name_${locale}`] || "Room"}
          width={300}
          height={200}
          className={`${classes.roomImage} ${imageLoading ? classes.imageLoading : ''}`}
          priority={false}
          onLoad={() => setImageLoading(false)}
          onError={handleImageError}
        />
        {hasMultipleImages && (
          <div className={classes.imageCount}>
            <span className={classes.imageCountText}>
              +{roomImages.length - 1}
            </span>
          </div>
        )}
      </div>
      
      <div className={classes.content}>
        <div className={classes.header}>
          <h3 className={classes.roomName}>
            {room[`name_${locale}`]}
          </h3>
          
          <div className={classes.roomSpecs}>
            <div className={classes.spec}>
              <span className={classes.specIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5zm0 2c-4.418 0-8 2.239-8 5v3h16v-3c0-2.761-3.582-5-8-5z"/>
                </svg>
              </span>
              <span className={classes.specText}>
                {room.capacity} {locale === "en" ? "persons" : "أشخاص"}
              </span>
            </div>
            <div className={classes.spec}>
              <span className={classes.specIcon}>📏</span>
              <span className={classes.specText}>
                {room.size} {locale === "en" ? "m²" : "م²"}
              </span>
            </div>
          </div>
        </div>

        <p className={classes.description}>
          {room[`description_${locale}`]}
        </p>

        <div className={classes.amenitiesIcons}>
          {[
            "/images/air-conditioner.png",
            "/images/television.png",
            "/images/shower.png",
            "/images/wi-fi-icon.png",
            "/images/minibar.png",
          ].map((src, idx) => (
            <span key={idx} className={classes.amenityIconItem}>
              <img src={src} alt="amenity" className={classes.amenityIconImg} />
            </span>
          ))}
        </div>

        {currentPriceVal != null && (
          <div className={classes.priceContainer}>
            <div className={classes.priceInfo}>
              {originalPriceVal != null && Number(originalPriceVal) > Number(currentPriceVal) && (
                <span className={classes.originalPrice}>
                  <span className={classes.originalPriceNumber}>{originalPriceVal}</span>
                  <span className={classes.originalPriceCurrency}>{currencyLabel}</span>
                </span>
              )}
              <span className={classes.currentPrice}>
                <span className={classes.currentPriceNumber}>{currentPriceVal}</span>
                <span className={classes.currentPriceCurrency}>{currencyLabel}</span>
              </span>
              <span className={classes.taxText}>
                {locale === "en" ? "Including taxes & fees" : "شامل الضرائب والرسوم"}
              </span>
            </div>
            
            <button
              className={classes.bookButton}
              onClick={handleBooking}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className={classes.spinner}></div>
              ) : (
                locale === "en" ? "Request Booking" : "طلب حجز"
              )}
            </button>
          </div>
        )}
      </div>
      <BookingModal
        isOpen={showBooking}
        room={room}
        hotel={hotel}
        onClose={() => setShowBooking(false)}
        onConfirm={() => setShowBooking(false)}
      />
    </div>
  );
}

export default RoomCard; 