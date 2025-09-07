"use client";

import { useLocale } from "next-intl";
import Image from "next/image";
import classes from "./HotelInfo.module.css";
import Rating from "@/components/general/Rating";
import { AMENITY_ICONS, AMENITY_NAMES } from "@/constants/amenities";

function HotelInfo({ hotel }) {
  const locale = useLocale();

  if (!hotel) {
    return (
      <div className={classes.main}>
        <div className={classes.container}>
          <p>Loading hotel information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={classes.main}>
      <div className={classes.container}>
        {/* Hotel Overview */}
        <div className={classes.overviewSection}>
          <h3 className={classes.sectionTitle}>
            {locale === "en" ? "Hotel Overview" : "نظرة عامة على الفندق"}
          </h3>
          <p className={classes.overviewText}>
            {hotel[`description_${locale}`] || hotel.description_en || 
             (locale === "en" ? "A luxurious hotel offering exceptional service and comfort." : "فندق فاخر يقدم خدمة استثنائية وراحة مطلقة.")}
          </p>
        </div>

        {/* Hotel Rating */}
        <div className={classes.ratingSection}>
          <div className={classes.ratingDisplay}>
            <Rating rating={hotel.rating || hotel.starsNumber} />
            <span className={classes.ratingText}>
              {hotel.rating || hotel.starsNumber}/5
            </span>
          </div>
        </div>

        {/* Hotel Details */}
        <div className={classes.detailsSection}>
          <h3 className={classes.sectionTitle}>
            {locale === "en" ? "Hotel Details" : "تفاصيل الفندق"}
          </h3>
          
          <div className={classes.detailsGrid}>
            <div className={classes.detailItem}>
              <span className={classes.detailIcon}>⭐</span>
              <div className={classes.detailContent}>
                <span className={classes.detailLabel}>
                  {locale === "en" ? "Rating" : "التقييم"}
                </span>
                <span className={classes.detailValue}>
                  {hotel.rating || hotel.starsNumber}/5
                </span>
              </div>
            </div>

            <div className={classes.detailItem}>
              <span className={classes.detailIcon}>🏨</span>
              <div className={classes.detailContent}>
                <span className={classes.detailLabel}>
                  {locale === "en" ? "Hotel Type" : "نوع الفندق"}
                </span>
                <span className={classes.detailValue}>
                  {(hotel.rating || hotel.starsNumber) >= 4 ? 
                   (locale === "en" ? "Luxury" : "فاخر") : 
                   (locale === "en" ? "Standard" : "عادي")}
                </span>
              </div>
            </div>

            <div className={classes.detailItem}>
              <span className={classes.detailIcon}>📍</span>
              <div className={classes.detailContent}>
                <span className={classes.detailLabel}>
                  {locale === "en" ? "Location" : "الموقع"}
                </span>
                <span className={classes.detailValue}>
                  {hotel[`location_${locale}`] || hotel.location_en}
                </span>
              </div>
            </div>

            <div className={classes.detailItem}>
              <span className={classes.detailIcon}>🏙️</span>
              <div className={classes.detailContent}>
                <span className={classes.detailLabel}>
                  {locale === "en" ? "City" : "المدينة"}
                </span>
                <span className={classes.detailValue}>
                  {hotel.city === "Makkah" ? 
                   (locale === "en" ? "Makkah" : "مكة المكرمة") : 
                   (locale === "en" ? "Madinah" : "المدينة المنورة")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Amenities Section */}
        <div className={classes.amenitiesSection}>
          <h3 className={classes.sectionTitle}>
            {locale === "en" ? "Amenities & Services" : "المرافق والخدمات"}
          </h3>
          
          <div className={classes.amenitiesGrid}>
            {hotel.amenities.map((amenity) => {
              const iconPath = AMENITY_ICONS[amenity];
              const amenityName = AMENITY_NAMES[amenity];
              
              if (!iconPath || !amenityName) return null;
              
              return (
                <div key={amenity} className={classes.amenityItem}>
                  <div className={classes.amenityIcon}>
                    <Image
                      src={iconPath}
                      alt={amenityName[locale] || amenityName.en}
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className={classes.amenityName}>
                    {amenityName[locale] || amenityName.en}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelInfo; 