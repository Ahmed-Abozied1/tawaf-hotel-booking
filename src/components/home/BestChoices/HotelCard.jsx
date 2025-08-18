"use client";

import classes from "./HotelCard.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

function HotelCard({ hotel, onClick }) {
  const locale = useLocale();

  return (
    <div className={classes.main} onClick={onClick}>
      <div 
        className={classes.imageContainer}
        style={{
          backgroundImage: `url(${hotel.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className={classes.ratingBadge}>
          <Image 
            src="/icons/star.svg" 
            alt="rating" 
            width="12" 
            height="12" 
          />
          <span>{hotel.rating}</span>
        </div>
      </div>

      <div className={classes.content}>
        <h3 className={classes.hotelName}>
          {hotel[`name_${locale}`]}
        </h3>
        
        <div className={classes.locationContainer}>
          <Image 
            src="/icons/location.svg" 
            alt="location" 
            width="14" 
            height="14" 
            className={classes.locationIcon}
          />
          <p className={classes.location}>
            {hotel[`location_${locale}`]}
          </p>
        </div>

        <div className={classes.pricing}>
          <div className={classes.originalPriceContainer}>
            <span className={classes.originalPrice}>
              {locale === "en" ? `SAR ${hotel.originalPrice}` : hotel.originalPrice}
            </span>
            {locale === "ar" && (
              <span className={classes.originalPriceCurrency}>ريال</span>
            )}
          </div>
          <div className={classes.currentPriceContainer}>
            <div className={classes.priceWithCurrency}>
              <span className={classes.currentPrice}>
                {locale === "en" ? `SAR ${hotel.price}` : hotel.price}
              </span>
              {locale === "ar" && (
                <span className={classes.currentPriceCurrency}>ريال</span>
              )}
            </div>
            <span className={classes.taxText}>
              {locale === "en" ? "Incl. taxes & fees" : "شامل الضرائب والرسوم"}
            </span>
          </div>
        </div>

        <button className={classes.bookButton}>
          {locale === "en" ? "Book Now" : "احجز الآن"}
        </button>
      </div>
    </div>
  );
}

export default HotelCard;