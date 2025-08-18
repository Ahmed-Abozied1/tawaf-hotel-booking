"use client";

import { useState, useContext, useEffect } from "react";
import classes from "./Hero.module.css";
import { useRouter } from "@/i18n/routing";
import Image from "next/image";
import { useLocale } from "next-intl";

import Rating from "../../general/Rating";
import Location from "../../general/Location";
import PriButton from "../../general/PriButton";
import ImagesPreviewer from "./ImagesPreviewer";

import HotelDetailsContext from "@/store/hotel-details-ctx";

import evaluateRating from "@/utils/evaluate-rating";

function Hero() {
  const { hotelDetails, isFavourited, toggleHotelToFavourites } =
    useContext(HotelDetailsContext);
  const locale = useLocale();
  const router = useRouter();
  const [isImagesPreviewerOpen, setIsImagesPreviewerOpen] = useState(false);

  const handleToggleImagesPreviewer = () => {
    setIsImagesPreviewerOpen((prev) => !prev);
  };

  return (
    <section className={classes.main}>
      <div className={classes.mainGrid}>
        <div className={classes.headerGrid}>
          <div className={classes.left}>
            <div className={classes.hotelNameContainer}>
              <h2 className={classes.hotelName}>
                {hotelDetails["name_" + locale]}
              </h2>
              <Rating rating={hotelDetails.rate} isBeg />
            </div>
            <Location
              className={classes.location}
              location={hotelDetails["possition_" + locale]}
              isBeg
            />
            {/* <div className={classes.numOfReviewsContainer}>
              <span className={classes["unknown🤔"]}>
                {hotelDetails.average_rate}
              </span>
              <b>
                {evaluateRating(parseFloat(hotelDetails.average_rate), locale)}
              </b>
              {hotelDetails.all_rates.length}{" "}
              {locale === "en" ? "reviews" : "مراجعة"}
            </div> */}
          </div>
          <div className={classes.right}>
            <div className={classes.priceContainer}>
              <span className={classes.price}>
                {locale === "en"
                  ? "SAR " + hotelDetails.price
                  : hotelDetails.price + " ريال"}
              </span>
              /{locale === "en" ? "night" : "ليلة"}
              {hotelDetails.discount_price !== null ? (
                <div className={classes.discountPrice}>
                  <span className={classes.price}>
                    {locale === "en"
                      ? "SAR " + hotelDetails.discount_price
                      : hotelDetails.discount_price + " ريال"}
                  </span>
                  /{locale === "en" ? "night" : "ليلة"}
                </div>
              ) : null}
            </div>
            <div className={classes.actionBtns}>
              <button
                type="button"
                className={classes.favBtn}
                onClick={toggleHotelToFavourites}
              >
                <Image
                  src={`/icons/heart${
                    isFavourited ? "-dark" : "-outlined"
                  }.svg`}
                  alt="favourite"
                  width="20"
                  height="20"
                />
              </button>
              {/* <button type="button" className={classes.shareBtn}>
                <Image
                  src="/icons/share.svg"
                  alt="share"
                  width="20"
                  height="20"
                />
              </button> */}
              <PriButton
                className={classes.bookNowBtn}
                onClick={() => {
                  router.push("/hotel-details#hotel-details-page-rooms");
                }}
              >
                {locale === "en" ? "Book now" : "احجز الآن"}
              </PriButton>
            </div>
          </div>
        </div>

        <div className={classes.imagesGrid}>
          <div className={classes.mainImage}>
            <Image src={hotelDetails.image[0]} alt="Voco Hotel" fill />
          </div>
          {hotelDetails.image.length > 1 ? (
            <div className={classes.otherImagesContainer}>
              {hotelDetails.image.map((image, index) => {
                if (index === 0 || index > 4) return;

                return (
                  <div key={index} className={classes.otherImage}>
                    <Image
                      src={image}
                      alt={"Hotel Image " + (index + 1)}
                      fill
                    />
                  </div>
                );
              })}
            </div>
          ) : null}
          {hotelDetails.image.length > 5 ? (
            <button
              type="button"
              className={classes.viewAllBtn}
              onClick={handleToggleImagesPreviewer}
            >
              {locale === "en" ? "View all photos" : "عرض جميع الصور"}
            </button>
          ) : null}
        </div>

        {/* ****** For Small Screens ******* */}
        {hotelDetails !== null ? (
          <ImagesPreviewer
            className={classes.imagesPreviewerComponent}
            onClose={() => {}}
            images={hotelDetails.image}
            isCloseBtnHidden
          />
        ) : null}
        {/* ******************************** */}

        {isImagesPreviewerOpen ? (
          <ImagesPreviewer
            onClose={handleToggleImagesPreviewer}
            images={hotelDetails.image}
          />
        ) : null}
      </div>
    </section>
  );
}

export default Hero;
