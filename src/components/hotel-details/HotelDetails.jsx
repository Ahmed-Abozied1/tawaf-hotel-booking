"use client";

import { useState, useEffect, useContext } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import classes from "./HotelDetails.module.css";
import { getHotelById } from "@/data/hotels";
import HotelGallery from "./HotelGallery";

import HeaderBooking from "../header/HeaderBooking/HeaderBooking";
import HotelMap from "./HotelMap";
import RoomTypes from "./RoomTypes";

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

    const fetchHotel = () => {
      if (hotelId === undefined || hotelId === null || hotelId === '') {
        if (isMounted) {
          setError("Hotel ID is missing or invalid");
          setLoading(false);
        }
        return;
      }
      
      let numericId;
      if (typeof hotelId === 'string') {
        numericId = parseInt(hotelId, 10);
      } else if (typeof hotelId === 'number') {
        numericId = hotelId;
      } else {
        if (isMounted) {
          setError("Invalid hotel ID format");
          setLoading(false);
        }
        return;
      }
      
      if (isNaN(numericId) || numericId < 1 || numericId > 12) {
        if (isMounted) {
          setError(`Hotel ID ${numericId} is out of range (1-12)`);
          setLoading(false);
        }
        return;
      }
      
      const hotelData = getHotelById(numericId);
      
      if (hotelData) {
        if (isMounted) {
          setHotel(hotelData);
          setError(null);

        }
      } else {
        if (isMounted) {
          setError(`No hotel found with ID: ${numericId}`);
        }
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
      <div className={classes.loadingContainer}>
        <div className={classes.loadingSpinner}></div>
        <p className={classes.loadingText}>
          {locale === "en" ? "Loading hotel details..." : "جارٍ تحميل تفاصيل الفندق..."}
        </p>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className={classes.errorContainer}>
        <div className={classes.errorContent}>
          <div className={classes.errorIcon}>⚠️</div>
          <h2 className={classes.errorTitle}>
            {locale === "en" ? "Hotel Not Found" : "الفندق غير موجود"}
          </h2>
          <p className={classes.errorMessage}>
            {locale === "en" ? "The hotel you're looking for doesn't exist." : "الفندق الذي تبحث عنه غير موجود."}
          </p>
          <p className={classes.errorDetails}>
            Hotel ID: {hotelId} | Type: {typeof hotelId}
          </p>
          
          <div className={classes.testLinks}>
            <h3>Test Links:</h3>
            <p>Try these hotel IDs:</p>
            <div className={classes.linkGrid}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(id => (
                <Link 
                  key={id} 
                  href={`/hotel/${id}`}
                  className={classes.testLink}
                >
                  Hotel {id}
                </Link>
              ))}
            </div>
          </div>
          
          <Link href="/hotels" className={classes.backButton}>
            {locale === "en" ? "Back to Hotels" : "العودة للفنادق"}
          </Link>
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
                    <span key={i} className={i < hotel.starsNumber ? classes.starFilled : classes.starEmpty}>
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
                    {hotel[`location_${locale}`] || hotel.location_en}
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
                  <div className={classes.amenityItem}>
                    <img 
                      src="/images/bus.png" 
                      alt="Transportation" 
                      className={classes.amenityIcon}
                    />
                    <span className={classes.amenityText}>
                      {locale === "en" ? "Transportation to Haram" : "نقل للحرم"}
                    </span>
                  </div>
                  
                  <div className={classes.amenityItem}>
                    <img 
                      src="/images/car.png" 
                      alt="Parking" 
                      className={classes.amenityIcon}
                    />
                    <span className={classes.amenityText}>
                      {locale === "en" ? "Car Parking" : "موقف سيارات"}
                    </span>
                  </div>
                  
                  <div className={classes.amenityItem}>
                    <img 
                      src="/images/sport.png" 
                      alt="Gym" 
                      className={classes.amenityIcon}
                    />
                    <span className={classes.amenityText}>
                      {locale === "en" ? "Gym" : "صالة رياضية"}
                    </span>
                  </div>
                  
                  <div className={classes.amenityItem}>
                    <img 
                      src="/images/swimming.png" 
                      alt="Swimming Pool" 
                      className={classes.amenityIcon}
                    />
                    <span className={classes.amenityText}>
                      {locale === "en" ? "Swimming Pool" : "حمام سباحة"}
                    </span>
                  </div>
                  
                  <div className={classes.amenityItem}>
                    <img 
                      src="/images/Restraunt.png" 
                      alt="Restaurant" 
                      className={classes.amenityIcon}
                    />
                    <span className={classes.amenityText}>
                      {locale === "en" ? "Restaurant" : "مطعم"}
                    </span>
                  </div>
                  
                  <div className={classes.amenityItem}>
                    <img 
                      src="/images/cleaning.png" 
                      alt="Room Cleaning" 
                      className={classes.amenityIcon}
                    />
                    <span className={classes.amenityText}>
                      {locale === "en" ? "Room Cleaning Service" : "خدمة تنظيف الغرف"}
                    </span>
                  </div>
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
