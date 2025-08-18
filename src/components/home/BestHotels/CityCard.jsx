"use client";

import classes from "./CityCard.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

function CityCard({ city, onClick }) {
  const locale = useLocale();

  return (
    <div 
      className={classes.main} 
      onClick={onClick}
      style={{
        backgroundImage: `url(${city.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className={classes.overlay}></div>
      
      <div className={classes.content}>
        <h3 className={classes.title}>
          {city[`title_${locale}`]}
        </h3>
        <p className={classes.description}>
          {city[`description_${locale}`]}
        </p>
        {/* Removed hotels count display as requested */}
        
        <button className={classes.exploreButton}>
          {locale === "en" ? "Explore Hotels" : "استكشف الفنادق"}
          <Image 
            src="/icons/arrow-right.svg" 
            alt="arrow" 
            width="16" 
            height="16" 
            className={classes.arrow}
          />
        </button>
      </div>
    </div>
  );
}

export default CityCard;