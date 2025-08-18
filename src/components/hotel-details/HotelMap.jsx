"use client";

import { useLocale } from "next-intl";
import { useMemo } from "react";
import classes from "./HotelMap.module.css";

function HotelMap({ hotel }) {
  const locale = useLocale();

  // Calculate distance to Haram using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c; // Distance in kilometers
    return distance;
  };

  // Memoize coordinates and distance calculations
  const mapData = useMemo(() => {
    if (!hotel) return null;

    // Default coordinates for each city
    const cityCoordinates = {
      "Makkah": { lat: 21.4225, lng: 39.8262 }, // Kaaba coordinates
      "Madinah": { lat: 24.4672, lng: 39.6112 } // Prophet's Mosque coordinates
    };

    // Ensure numeric coordinates
    const parsedLat = Number(hotel.lat);
    const parsedLng = Number(hotel.lng);
    const hasValidCoords = Number.isFinite(parsedLat) && Number.isFinite(parsedLng);

    // Use hotel coordinates if valid; otherwise fall back to city default
    const hotelCoords = hasValidCoords
      ? { lat: parsedLat, lng: parsedLng }
      : (cityCoordinates[hotel.city] || cityCoordinates["Makkah"]);

    // Calculate distance to Haram
    const haramCoords = cityCoordinates[hotel.city] || cityCoordinates["Makkah"];
    const distance = calculateDistance(
      hotelCoords.lat,
      hotelCoords.lng,
      haramCoords.lat,
      haramCoords.lng
    );

    // Estimate walking time (assuming 5 km/h walking speed)
    const walkingTime = Math.round(distance * 12); // 12 minutes per km

    return {
      coordinates: hotelCoords,
      haramCoords,
      distance: distance.toFixed(2),
      walkingTime,
      city: hotel.city,
      hasValidCoords
    };
  }, [hotel]);

  if (!hotel || !mapData) {
    return (
      <div className={classes.main}>
        <div className={classes.container}>
          <p>Loading map...</p>
        </div>
      </div>
    );
  }

  const { coordinates, distance, walkingTime, city, hasValidCoords } = mapData;
  const placeName = `${hotel.name_en || ""} ${hotel.name_ar || ""} ${city}`.trim();
  const placeQuery = encodeURIComponent(placeName);
  const embedSrc = `https://www.google.com/maps?q=${placeQuery}&z=18&output=embed`;
  const isMakkah = city === "Makkah";
  const haramName = isMakkah ? "الحرم المكي الشريف" : "المسجد النبوي الشريف";
  const haramNameEn = isMakkah ? "Holy Kaaba" : "Prophet's Mosque";

  return (
    <div className={classes.main}>
      <div className={classes.container}>
        {/* Google Maps Embed (no API key required) */}
        <div className={classes.mapContainer}>
          <iframe
            src={embedSrc}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${hotel.name_en} - ${hotel.name_ar}`}
            className={classes.googleMap}
          ></iframe>
        </div>

        {/* Map Actions */}
        <div className={classes.mapActions}>
          <a 
            href={`https://www.google.com/maps?q=${placeQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className={classes.openInGoogleMaps}
          >
            {locale === "en" ? "Open in Google Maps" : "افتح في خرائط جوجل"}
          </a>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${placeQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className={classes.openInAppleMaps}
          >
            {locale === "en" ? "Directions" : "الاتجاهات"}
          </a>
          <a 
            href={`https://maps.apple.com/?q=${placeQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className={classes.openInAppleMaps}
          >
            {locale === "en" ? "Open in Apple Maps" : "افتح في خرائط آبل"}
          </a>
        </div>

        {/* Location Information */}
        <div className={classes.locationInfo}>
          <div className={classes.locationDetails}>
            <div className={classes.locationDetail}>
              <span>📍</span>
              <span>{hotel[`location_${locale}`] || hotel.location_en}</span>
            </div>
            <div className={classes.locationDetail}>
              <span>🏙️</span>
              <span>{city === "Makkah" ? "مكة المكرمة" : "المدينة المنورة"}، المملكة العربية السعودية</span>
            </div>
            <div className={classes.coordinates}>
              <span className={classes.coordinatesLabel}>
                {locale === "en" ? "Coordinates:" : "الإحداثيات:"}
              </span>
              <span className={classes.coordinatesValue}>
                {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
              </span>
            </div>
            {!hasValidCoords && (
              <div className={classes.coordinates}>
                <span className={classes.coordinatesLabel}>
                  {locale === "en" ? "Note:" : "ملاحظة:"}
                </span>
                <span className={classes.coordinatesValue}>
                  {locale === "en" ? "Exact hotel coordinates not available; showing city center." : "إحداثيات الفندق غير متوفرة بدقة، يتم عرض مركز المدينة."}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Distance Information */}
        <div className={classes.distanceInfo}>
          <div className={classes.distanceTitle}>
            {locale === "en" ? `Distance to ${haramNameEn}` : `المسافة إلى ${haramName}`}
          </div>
          <div className={classes.distanceValue}>
            {locale === "en" ? 
              `${distance} km (${walkingTime} min walking)` : 
              `${distance} كم (${walkingTime} دقيقة مشي)`
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelMap; 