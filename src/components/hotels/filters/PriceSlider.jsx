"use client";

import { useState, useEffect, useContext, useRef } from "react";
import classes from "./PriceSlider.module.css";
import { useLocale } from "next-intl";
import HotelsContext from "@/store/hotels-ctx";

function PriceSlider({ onMinPriceChange, onMaxPriceChange }) {
  const { searchFilters } = useContext(HotelsContext);
  const locale = useLocale();
  const [minPrice, setMinPrice] = useState(searchFilters?.minPrice || 65);
  const [maxPrice, setMaxPrice] = useState(searchFilters?.maxPrice || 10000);
  
  const sliderRef = useRef(null);
  const isDragging = useRef(false);
  const dragType = useRef(null); // "min" or "max"

  // Update local state when context changes
  useEffect(() => {
    if (searchFilters?.minPrice) {
      setMinPrice(searchFilters.minPrice);
    }
    if (searchFilters?.maxPrice) {
      setMaxPrice(searchFilters.maxPrice);
    }
  }, [searchFilters]);

  // Calculate positions based on price values
  const getPosition = (price) => {
    const percentage = (price - 65) / (10000 - 65);
    return percentage * 100;
  };

  const minPosition = getPosition(minPrice);
  const maxPosition = getPosition(maxPrice);

  // Handle mouse/touch events
  const handleStart = (e, type) => {
    e.preventDefault();
    isDragging.current = true;
    dragType.current = type;
    
    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleEnd);
    document.addEventListener('touchmove', handleMove);
    document.addEventListener('touchend', handleEnd);
  };

  const handleMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    
    let percentage;
    if (locale === "ar") {
      percentage = (rect.right - clientX) / rect.width;
    } else {
      percentage = (clientX - rect.left) / rect.width;
    }
    
    percentage = Math.max(0, Math.min(1, percentage));
    const newPrice = Math.round(65 + percentage * (10000 - 65));
    
    if (dragType.current === "min") {
      if (newPrice <= maxPrice) {
        setMinPrice(newPrice);
        onMinPriceChange(newPrice);
      }
    } else if (dragType.current === "max") {
      if (newPrice >= minPrice) {
        setMaxPrice(newPrice);
        onMaxPriceChange(newPrice);
      }
    }
  };

  const handleEnd = () => {
    isDragging.current = false;
    dragType.current = null;
    
    document.removeEventListener('mousemove', handleMove);
    document.removeEventListener('mouseup', handleEnd);
    document.removeEventListener('touchmove', handleMove);
    document.removeEventListener('touchend', handleEnd);
  };

  return (
    <div className={classes.priceSlider}>
      <div className={classes.sliderContainer} ref={sliderRef}>
        {/* Track */}
        <div className={classes.track}></div>
        
        {/* Range between thumbs */}
        <div 
          className={classes.range}
          style={{
            left: `${Math.min(minPosition, maxPosition)}%`,
            width: `${Math.abs(maxPosition - minPosition)}%`
          }}
        ></div>
        
        {/* Min thumb */}
        <div
          className={`${classes.thumb} ${classes.minThumb}`}
          style={{ 
            left: locale === "ar" ? `${100 - minPosition}%` : `${minPosition}%`,
            marginLeft: '-10px'
          }}
          onMouseDown={(e) => handleStart(e, "min")}
          onTouchStart={(e) => handleStart(e, "min")}
        >
          <div className={classes.tooltip}>
            {locale === "en" ? `SAR ${minPrice}` : `${minPrice} ريال`}
          </div>
        </div>
        
        {/* Max thumb */}
        <div
          className={`${classes.thumb} ${classes.maxThumb}`}
          style={{ 
            left: locale === "ar" ? `${100 - maxPosition}%` : `${maxPosition}%`,
            marginLeft: '-10px'
          }}
          onMouseDown={(e) => handleStart(e, "max")}
          onTouchStart={(e) => handleStart(e, "max")}
        >
          <div className={classes.tooltip}>
            {locale === "en" ? `SAR ${maxPrice}` : `${maxPrice} ريال`}
          </div>
        </div>
      </div>
      
      <div className={classes.priceRange}>
        <span className={classes.minPriceDisplay}>
          {locale === "en" ? `SAR ${minPrice}` : `${minPrice} ريال`}
        </span>
        <span className={classes.maxPriceDisplay}>
          {locale === "en" ? `SAR ${maxPrice}` : `${maxPrice} ريال`}
        </span>
      </div>
    </div>
  );
}

export default PriceSlider;