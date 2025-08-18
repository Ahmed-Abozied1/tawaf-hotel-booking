"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import Image from "next/image";
import classes from "./RoomCard.module.css";

function RoomCard({ room }) {
  const locale = useLocale();
  const [isLoading, setIsLoading] = useState(false);

  const handleBooking = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    
    // Here you would typically redirect to booking page or show booking modal
    alert(locale === "en" ? "Redirecting to booking..." : "جاري التوجيه إلى صفحة الحجز...");
  };

  return (
    <div className={classes.card}>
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

        <div className={classes.priceContainer}>
          <div className={classes.priceInfo}>
            <span className={classes.originalPrice}>
              <span className={classes.originalPriceNumber}>{room.originalPrice}</span>
              <span className={classes.originalPriceCurrency}>{locale === "en" ? "SAR" : "ريال"}</span>
            </span>
            <span className={classes.currentPrice}>
              <span className={classes.currentPriceNumber}>{room.currentPrice}</span>
              <span className={classes.currentPriceCurrency}>{locale === "en" ? "SAR" : "ريال"}</span>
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
      </div>
    </div>
  );
}

export default RoomCard; 