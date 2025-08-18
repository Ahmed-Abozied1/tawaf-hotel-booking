"use client";

import { useState, useContext, useEffect } from "react";
import { useRouter } from "@/i18n/routing";
import classes from "./HotelCard.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

import Location from "./Location";
import Rating from "./Rating";

import GeneralContext from "@/store/general-ctx";
import HotelDetailsContext from "@/store/hotel-details-ctx";

import evaluateRating from "@/utils/evaluate-rating";

function HotelCard({
  hotelObj,
  hotelId,
  image,
  imagesNumber,
  name,
  location,
  starsNumber,
  amenitiesNumber,
  averageRating,
  reviewsNumber,
  cost,
}) {
  const { addFavourite, removeFavourite, favourites } =
    useContext(GeneralContext);
  const { getHotelDetails } = useContext(HotelDetailsContext);
  const [isFavourited, setIsFavourited] = useState(false);
  const locale = useLocale();
  const router = useRouter();

  useEffect(() => {
    // Check if this hotel has already been favourited or not
    if (favourites.length)
      setIsFavourited(favourites.findIndex((fav) => fav.id === hotelId) !== -1);
  }, [favourites]);

  const handleToggleHotelToFavourites = (e) => {
    e.stopPropagation();

    if (isFavourited) {
      removeFavourite(hotelId);
    } else {
      addFavourite(hotelObj);
    }

    setIsFavourited((prev) => !prev);
  };

  return (
    <div
      className={classes.main}
      onClick={() => {
        getHotelDetails(hotelId);
        router.push(`/hotel/${hotelId}`);
      }}
    >
      <div className={classes.imageContainer}>
        <Image src={image} alt={name} fill />
        <span className={classes.imagesNumber}>
          {imagesNumber} {locale === "en" ? "images" : "صورة"}
        </span>
      </div>
      <div className={classes.rightSide}>
        <div className={classes.body}>
          <div className={classes.leftBody}>
            <h3 className={classes.hotelName}>{name}</h3>
            <Location location={location} />
            <div className={classes.ratingAndAmenities}>
              <Rating rating={starsNumber} isBeg />
              <span className={classes.amenitiesNumber}>
                <Image
                  src="/icons/tea.svg"
                  alt="amenities"
                  width="16"
                  height="16"
                />
                <b>{amenitiesNumber}</b>{" "}
                {locale === "en" ? "Aminities" : "وسائل راحة"}
              </span>
            </div>
            {/* <div className={classes.numOfReviewsContainer}>
              <span className={classes["unknown🤔"]}>{averageRating}</span>
              <b>{evaluateRating(parseFloat(averageRating), locale)}</b>
              {reviewsNumber} {locale === "en" ? "reviews" : "مراجعة"}
            </div> */}
            <div className={classes.responseRightBody}>
              {locale === "en" ? "starting from" : "يبدأ من"}
              <div className={classes.costContainer}>
                <span className={classes.cost}>
                  {locale === "en" ? "SAR " + cost : cost + " ريال"}
                </span>
                /{locale === "en" ? "night" : "ليلة"}
              </div>
              {hotelObj.discount_price !== null ? (
                <span className={classes.discountPrice}>
                  {locale === "en" ? "SAR " + hotelObj.discount_price : hotelObj.discount_price + " ريال"}
                </span>
              ) : null}
            </div>
          </div>
          <div className={classes.rightBody}>
            <button
              className={classes.favouriteButton}
              onClick={handleToggleHotelToFavourites}
            >
              <Image
                src={
                  isFavourited
                    ? "/icons/heart-filled.svg"
                    : "/icons/heart-outlined.svg"
                }
                alt="favourite"
                width="24"
                height="24"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
