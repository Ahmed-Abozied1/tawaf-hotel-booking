"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import Image from "next/image";
import classes from "./HotelGallery.module.css";

function HotelGallery({ hotel }) {
  const locale = useLocale();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  // Safety check for hotel object
  if (!hotel) {
    return (
      <div className={classes.galleryContainer}>
        <div className={classes.mainImageWrapper}>
          <Image
            src="/images/placeholder-hotel.jpg"
            alt="Hotel Placeholder"
            fill
            className={classes.mainImage}
            priority
          />
          <div className={classes.placeholderOverlay}>
            <div className={classes.placeholderContent}>
              <span className={classes.placeholderIcon}>🏨</span>
              <p>Hotel Image Loading...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Use hotel images from database
  let images = [];
  
  // Add main image if available
  if (hotel.mainImage) {
    images.push(hotel.mainImage);
  }
  
  // Add additional images if available
  if (hotel.images && Array.isArray(hotel.images)) {
    images = images.concat(hotel.images);
  }
  
  // Fallback to placeholder if no images
  if (images.length === 0) {
    images = ["/images/placeholder-hotel.jpg"];
  }

  // Don't render until mounted
  if (!isMounted) {
    return (
      <div className={classes.galleryContainer}>
        <div className={classes.loadingWrapper}>
          <div className={classes.loadingContent}>
            <div className={classes.loadingSpinner}></div>
            <p>Loading Gallery...</p>
          </div>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setSelectedImage(prev => prev === images.length - 1 ? 0 : prev + 1);
  };

  const prevImage = () => {
    setSelectedImage(prev => prev === 0 ? images.length - 1 : prev - 1);
  };

  return (
    <div className={classes.galleryContainer}>
      {/* Main Image */}
      <div className={classes.mainImageWrapper}>
        <Image
          src={images[selectedImage]}
          alt={hotel[`name_${locale}`] || "Hotel"}
          fill
          className={classes.mainImage}
          priority
        />
      </div>

      {/* Thumbnail Images */}
      {images.length > 1 && (
        <div className={classes.thumbnailsContainer}>
          <div className={classes.thumbnailsWrapper}>
            {images.map((image, index) => (
              <div
                key={index}
                className={`${classes.thumbnailItem} ${
                  selectedImage === index ? classes.active : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <div className={classes.thumbnailImageWrapper}>
                  <Image
                    src={image}
                    alt={`${hotel[`name_${locale}`] || "Hotel"} ${index + 1}`}
                    fill
                    className={classes.thumbnailImage}
                  />
                  {selectedImage === index && (
                    <div className={classes.activeIndicator}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default HotelGallery; 