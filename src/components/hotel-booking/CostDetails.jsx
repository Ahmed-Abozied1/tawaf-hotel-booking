"use client";

import { useEffect, useContext, useState } from "react";
import classes from "./CostDetails.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

import GeneralContext from "@/store/general-ctx";

import evaluateRating from "@/utils/evaluate-rating";

function CostDetails({ className, onStoreFinalData }) {
  const { stayDetails, bookedHotel, discount, setBookedHotel } =
    useContext(GeneralContext);
  const locale = useLocale();
  const [details, setDetails] = useState({
    roomType: "---",
    image: "",
    price: 0,
    hotelName: "---",
    averageRating: "0.00",
    reviewsNumber: 0,
    discount: "",
    taxes: 0,
  });

  useEffect(() => {
    if (bookedHotel !== null) {
      const newBookedHotel = {
        ...bookedHotel,
      };

      // * 1. Calculating Base Price
      if (bookedHotel.roomId) {
        newBookedHotel.price *=
          stayDetails.nightsNumber * stayDetails.roomsGuests.rooms;
      }

      // * 2. Calculating Taxes
      newBookedHotel.taxes = parseFloat(newBookedHotel.price) * 0.15;
      if (bookedHotel.offerId) {
        newBookedHotel.taxes +=
          (parseFloat(newBookedHotel.suhoor) +
            parseFloat(newBookedHotel.breakfast)) *
          0.15;
      }

      // * 3. Calculating Discount
      newBookedHotel.discount = discount
        ? discount * parseFloat(newBookedHotel.price)
        : 0;

      // * 4. Calculating Total Price
      let totalPrice =
        newBookedHotel.price - newBookedHotel.discount + newBookedHotel.taxes;
      if (bookedHotel.offerId) {
        totalPrice += newBookedHotel.suhoor + newBookedHotel.breakfast;
      }
      newBookedHotel.totalPrice = totalPrice;

      setDetails(newBookedHotel);

      if (onStoreFinalData) onStoreFinalData(newBookedHotel);
    }
  }, [stayDetails, bookedHotel]);

  return (
    <aside className={`${classes.main} ${className}`}>
      <div className={classes.hotelNameAndRating}>
        <div className={classes.imageContainer}>
          {details.image ? (
            <Image src={details.image} alt={details.hotelName} fill />
          ) : null}
        </div>
        <div className={classes.hotelDetails}>
          <p className={classes.hotelName}>{details.hotelName}</p>
          <p className={classes.hotelRooms}>{details.roomType}</p>
          <div className={classes.ratingContainer}>
            {details.roomId ? null : (
              // <>
              //   <span className={classes.rating}>{details.averageRating}</span>
              //   <b>
              //     {evaluateRating(parseFloat(details.averageRating), locale)}
              //   </b>
              //   {details.reviewsNumber} {locale === "en" ? "reviews" : "مراجعة"}
              // </>
              <>
                {locale === "en"
                  ? "For " + details.nightsNumber + " nights"
                  : details.nightsNumber + " ليالي"}
              </>
            )}
          </div>
        </div>
      </div>
      {/* <div className={classes.protect}>
        {locale === "en" ? "Your booking is protected by" : "حجزك محمي بواسطة"}{" "}
        <b>{locale === "en" ? "TAWAF" : "طواف"}</b>
      </div> */}
      <div className={classes.priceDetails}>
        <h3 className={classes.priceTitle}>
          {locale === "en" ? "Price Details" : "تفاصيل السعر"}
        </h3>
        <div className={classes.priceDetPiece}>
          {locale === "en" ? "Base Fare" : "السعر الأساسي"}
          <span className={classes.cost}>
            {locale === "en" ? "SAR " + details.price : details.price + " ريال"}
          </span>
        </div>
        {/* * Suhoor and breakfast * */}
        {details.suhoor ? (
          <div className={classes.priceDetPiece}>
            {locale === "en" ? "Suhoor" : "سحور"}
            <span className={classes.cost}>
              {locale === "en"
                ? "SAR " + details.suhoor
                : details.suhoor + " ريال"}
            </span>
          </div>
        ) : null}
        {details.breakfast ? (
          <div className={classes.priceDetPiece}>
            {locale === "en" ? "Breakfast" : "إفطار"}
            <span className={classes.cost}>
              {locale === "en"
                ? "SAR " + details.breakfast
                : details.breakfast + " ريال"}
            </span>
          </div>
        ) : null}
        {/* ************************ */}
        <div className={classes.priceDetPiece}>
          {locale === "en" ? "Discount" : "تخفيض"}
          <span className={classes.cost}>
            {locale === "en"
              ? "SAR " + details.discount
              : details.discount + " ريال"}
          </span>
        </div>
        <div className={classes.priceDetPiece}>
          {locale === "en" ? "Taxes" : "ضريبة"}
          <span className={classes.cost}>
            {locale === "en" ? "SAR " + details.taxes : details.taxes + " ريال"}
          </span>
        </div>
      </div>
      <div className={classes.totalCost}>
        {locale === "en" ? "Total" : "الإجمالي"}
        <span className={classes.cost}>
          {locale === "en"
            ? "SAR " + details.totalPrice
            : details.totalPrice + " ريال سعودي"}
        </span>
      </div>
    </aside>
  );
}

export default CostDetails;
