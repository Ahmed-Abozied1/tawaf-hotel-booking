"use client";

import { useState, useEffect, useContext } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import classes from "./HotelDetails.module.css";
import { fetchHotelById } from "@/data/hotelApi";
import HotelGallery from "./HotelGallery";

import HeaderBooking from "../header/HeaderBooking/HeaderBooking";
import HotelMap from "./HotelMap";
import RoomTypes from "./RoomTypes";
import { PageLoadingOverlay, SkeletonLoader } from "../general/loading";

import HotelDetailsContext from "@/store/hotel-details-ctx";

function HotelDetails({ hotelId }) {
  const locale = useLocale();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    let isMounted = true;

    const fetchHotel = async () => {
      if (hotelId === undefined || hotelId === null || hotelId === '') {
        if (isMounted) {
          setError("Hotel ID is missing or invalid");
          setLoading(false);
        }
        return;
      }
      
      const hotelData = await fetchHotelById(hotelId);
      if (hotelData && isMounted) {
        setHotel(hotelData);
        setError(null);
      } else if (isMounted) {
        setError(`Failed to load hotel`);
      }
      
      if (isMounted) {
        setLoading(false);
      }
    };

    fetchHotel();

    return () => {
      isMounted = false;
    };
  }, [hotelId]); // Removed getHotelReviews from dependencies



  // Don't render until mounted to prevent hydration issues
  if (!isMounted) {
    return (
      <div className={classes.loadingContainer}>
        <div className={classes.loadingSpinner}></div>
        <p className={classes.loadingText}>
          {locale === "en" ? "Loading..." : "جارٍ التحميل..."}
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={classes.mainContainer}>
        <div className={classes.searchSection}>
          <HeaderBooking />
        </div>
        <div className={classes.contentContainer}>
          <div className={classes.mainContent}>
            <SkeletonLoader variant="card" />
            <SkeletonLoader variant="card" />
            <SkeletonLoader variant="card" />
          </div>
        </div>
        <PageLoadingOverlay 
          isLoading={true}
          text={locale === "en" ? "Please wait while loading hotel data..." : "يرجى الانتظار لتحميل بيانات الفندق"}
        />
      </div>
    );
  }

  if (error || !hotel) {
    // Render a graceful placeholder page with the same design
    const placeholderHotel = {
      id: hotelId,
      name_en: "Hotel Not Found",
      name_ar: "الفندق غير موجود",
      stars: 0,
      address_en: "",
      address_ar: "",
      city: "makkah",
      mainImage: null,
      images: [],
      amenities: [],
      rooms: []
    };

    return (
      <div className={classes.mainContainer}>
        {/* Search Section */}
        <div className={classes.searchSection}>
          <HeaderBooking />
        </div>

        {/* Main Content */}
        <div className={classes.contentContainer}>
          <div className={classes.mainContent}>
            {/* Left Column - Main Content */}
            <div className={classes.leftColumn}>
              {/* Hotel Gallery - Compact */}
              <div className={classes.gallerySection}>
                <div className={classes.hotelHeader}>
                  <h3 className={classes.hotelTitle}>
                    {locale === "en" ? placeholderHotel.name_en : placeholderHotel.name_ar}
                  </h3>
                  <div className={classes.hotelRatingStars}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={classes.starEmpty}>★</span>
                    ))}
                  </div>
                  <div className={classes.hotelLocationInfo}>
                    <Image 
                      src="/icons/location.svg" 
                      alt="location" 
                      width="20" 
                      height="20" 
                      className={classes.locationIcon}
                    />
                    <span className={classes.locationText}>
                      {locale === 'en' ? 'Makkah' : 'مكة'}
                    </span>
                  </div>
                </div>
                <div className={classes.galleryWrapper}>
                  <HotelGallery hotel={placeholderHotel} />
                </div>
              </div>

              {/* Hotel Info & Amenities Card */}
              <div className={classes.hotelInfoCard}>
                <div className={classes.hotelDescription}>
                  <h3 className={classes.descriptionTitle}>
                    {locale === "en" ? "Hotel Description" : "وصف الفندق"}
                  </h3>
                  <p className={classes.descriptionText}>
                    {locale === 'en' ? 'This hotel could not be found. Please go back to hotels.' : 'لا يمكن العثور على هذا الفندق. من فضلك عُد إلى صفحة الفنادق.'}
                  </p>
                </div>

                <div className={classes.amenitiesSection}>
                  <h4 className={classes.amenitiesTitle}>
                    {locale === "en" ? "Amenities & Services" : "المرافق والخدمات"}
                  </h4>
                  <div className={classes.amenitiesGrid}></div>
                </div>
              </div>

              {/* Room Types (fallback standardized) */}
              <div className={classes.roomsSection}>
                <RoomTypes hotel={placeholderHotel} />
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className={classes.rightColumn}>
              {/* Hotel Map */}
              <div className={classes.mapSection}>
                <div className={classes.mapWrapper}>
                  <HotelMap hotel={placeholderHotel} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={classes.mainContainer}>
      {/* Search Section */}
      <div className={classes.searchSection}>
        <HeaderBooking />
      </div>
      
      {/* Main Content */}
      <div className={classes.contentContainer}>

        
        <div className={classes.mainContent}>
          {/* Left Column - Main Content */}
          <div className={classes.leftColumn}>
            {/* Hotel Gallery - Compact */}
            <div className={classes.gallerySection}>
              <div className={classes.hotelHeader}>
                <h3 className={classes.hotelTitle}>
                  {hotel[`name_${locale}`] || hotel.name_en}
                </h3>
                <div className={classes.hotelRatingStars}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < (hotel.stars || 0) ? classes.starFilled : classes.starEmpty}>
                      ★
                    </span>
                  ))}
                </div>
                <div className={classes.hotelLocationInfo}>
                  <Image 
                    src="/icons/location.svg" 
                    alt="location" 
                    width="20" 
                    height="20" 
                    className={classes.locationIcon}
                  />
                  <span className={classes.locationText}>
                    {(() => {
                      const cityLabel = hotel.city === 'makkah' ? (locale==='en'?'Makkah':'مكة') : (locale==='en'?'Madinah':'المدينة');
                      const addressText = hotel[`address_${locale}`] || hotel.address_en || hotel.address_ar || '';
                      return addressText ? `${cityLabel} , ${addressText}` : cityLabel;
                    })()}
                  </span>
                </div>
              </div>
              <div className={classes.galleryWrapper}>
                <HotelGallery hotel={hotel} />
              </div>
            </div>



            {/* Hotel Info & Amenities Card */}
            <div className={classes.hotelInfoCard}>
              <div className={classes.hotelDescription}>
                <h3 className={classes.descriptionTitle}>
                  {locale === "en" ? "Hotel Description" : "وصف الفندق"}
                </h3>
                <p className={classes.descriptionText}>
                  {hotel[`description_${locale}`] || hotel.description_en || (locale === "en" ? "No description available." : "لا يوجد وصف متاح.")}
                </p>
              </div>
              
              <div className={classes.amenitiesSection}>
                <h4 className={classes.amenitiesTitle}>
                  {locale === "en" ? "Amenities & Services" : "المرافق والخدمات"}
                </h4>
                <div className={classes.amenitiesGrid}>
                  {/* Display amenities with images first */}
                  {hotel.amenitiesWithImages && hotel.amenitiesWithImages.length > 0 ? (
                    hotel.amenitiesWithImages.map((amenity, index) => (
                      <div key={`with-image-${index}`} className={classes.amenityItem}>
                        <div className={classes.amenityIconContainer}>
                          <img 
                            src={amenity.image} 
                            alt={amenity[`name_${locale}`] || amenity.name_en} 
                            className={classes.amenityIcon}
                          />
                        </div>
                        <span className={classes.amenityText}>
                          {amenity[`name_${locale}`] || amenity.name_en}
                        </span>
                      </div>
                    ))
                  ) : (
                    /* Fallback to regular amenities */
                    hotel.amenities && hotel.amenities.map((amenity, index) => {
                      const amenityIcons = {
                        wifi: "/images/wi-fi-icon.png",
                        pool: "/images/swimming.png",
                        parking: "/images/car.png",
                        restaurant: "/images/Restraunt.png",
                        gym: "/images/sport.png",
                        room_service: "/images/cleaning.png",
                        haram_shuttle: "/images/bus.png",
                        spa: "/images/fitness.png",
                        fitness: "/images/fitness.png"
                      };
                      
                      const amenityNames = {
                        wifi: { en: "WiFi", ar: "واي فاي" },
                        pool: { en: "Swimming Pool", ar: "حمام سباحة" },
                        parking: { en: "Car Parking", ar: "موقف سيارات" },
                        restaurant: { en: "Restaurant", ar: "مطعم" },
                        gym: { en: "Gym", ar: "صالة رياضية" },
                        room_service: { en: "Room Service", ar: "خدمة الغرف" },
                        haram_shuttle: { en: "Transportation to Haram", ar: "نقل للحرم" },
                        spa: { en: "Spa", ar: "سبا" },
                        fitness: { en: "Fitness Center", ar: "مركز لياقة بدنية" }
                      };
                      
                      return (
                        <div key={index} className={classes.amenityItem}>
                          <img 
                            src={amenityIcons[amenity] || "/images/wi-fi-icon.png"} 
                            alt={amenityNames[amenity]?.[locale] || amenity} 
                            className={classes.amenityIcon}
                          />
                          <span className={classes.amenityText}>
                            {amenityNames[amenity]?.[locale] || amenity}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Room Types */}
            <div className={classes.roomsSection}>
              <RoomTypes hotel={hotel} />
            </div>


          </div>

          {/* Right Column - Sidebar */}
          <div className={classes.rightColumn}>
            {/* Hotel Map */}
            <div className={classes.mapSection}>
              <div className={classes.mapWrapper}>
                <HotelMap hotel={hotel} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;
