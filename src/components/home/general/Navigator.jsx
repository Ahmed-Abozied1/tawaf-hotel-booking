import { useState, useRef, useEffect } from "react";
import classes from "./Navigator.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

function Navigator({
  className,
  sliderEl,
  normalCardSize,
  responsiveCardSize,
}) {
  const locale = useLocale();
  const [currentSliderLeft, setCurrentSliderLeft] = useState(0);
  const [maxSliderLeft, setMaxSliderLeft] = useState(0);

  useEffect(() => {
    if (!sliderEl || typeof sliderEl.scrollWidth === 'undefined') return;
    const maxSliderElLeft = sliderEl.scrollWidth - sliderEl.offsetWidth - 2;
    setMaxSliderLeft(maxSliderElLeft);

    const handleScroll = (e) => {
      setCurrentSliderLeft(
        locale === "en" ? e.target.scrollLeft : -e.target.scrollLeft
      );
    };

    sliderEl.addEventListener("scroll", handleScroll);

    return () => {
      sliderEl.removeEventListener("scroll", handleScroll);
    };
  }, [sliderEl]);

  const handleNavPageClick = (direction) => {
    if (!sliderEl) return;
    
    let currentDirection = direction;

    if (locale === "ar") {
      currentDirection = currentDirection === "next" ? "prev" : "next";
    }

    if (currentDirection === "next") {
      sliderEl.scrollBy(
        window.innerWidth >= 590 ? normalCardSize : responsiveCardSize,
        0
      );
    } else {
      sliderEl.scrollBy(
        -(window.innerWidth >= 590 ? normalCardSize : responsiveCardSize),
        0
      );
    }
  };

  return (
    <div className={`${classes.main} ${className}`}>
      <span
        className={`${classes.navBtn} ${
          currentSliderLeft > 0 ? classes.active : classes.disabled
        }`}
        onClick={handleNavPageClick.bind(this, "prev")}
      >
        <Image
          src="/icons/chevron-left.svg"
          alt="previous arrow"
          width="27"
          height="27"
        />
      </span>
      <span
        className={`${classes.navBtn} ${
          currentSliderLeft < maxSliderLeft ? classes.active : classes.disabled
        }`}
        onClick={handleNavPageClick.bind(this, "next")}
      >
        <Image
          src="/icons/chevron-right.svg"
          alt="next arrow"
          width="27"
          height="27"
        />
      </span>
    </div>
  );
}

export default Navigator;
