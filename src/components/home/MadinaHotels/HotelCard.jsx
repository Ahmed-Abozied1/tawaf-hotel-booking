"use client";

import classes from "./HotelCard.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

import Location from "../../general/Location";
import Rating from "../../general/Rating";

function HotelCard({
  image,
  hotelName,
  location,
  rating,
  cost,
  discountPrice,
  onClick,
}) {
  const locale = useLocale();

  return (
    <div className={classes.main} onClick={onClick}>
      <div className={classes.hotelImage}>
        <Image src={image} alt={hotelName} fill />
      </div>

      <div className={classes.body}>
        <div className={classes.hotelDetails}>
          <h4 className={classes.hotelName}>{hotelName}</h4>
          <Location location={location} />
          <Rating rating={rating} />
        </div>

        <div className={classes.costPerNightContainer}>
          {locale === "en" ? "starting from" : "يبدأ من"}
          <div className={classes.costPerNight}>
            <span className={classes.cost}>
              {locale === "en" ? "SAR " + cost : cost + " ريال"}
            </span>
            /{locale === "en" ? "night" : "ليلة"}
          </div>
          {discountPrice !== null ? (
            <div className={classes.discountPrice}>
              <span className={classes.price}>
                {locale === "en"
                  ? "SAR " + discountPrice
                  : discountPrice + " ريال"}
              </span>
              /{locale === "en" ? "night" : "ليلة"}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
