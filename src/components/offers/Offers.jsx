"use client";

import { useContext } from "react";
import classes from "./Offers.module.css";
import { useLocale } from "next-intl";

import OfferCard from "../home/Offers/OfferCard";

import HomeContext from "@/store/home-ctx";
import GeneralContext from "@/store/general-ctx";

function Offers() {
  const { ramadanOffers } = useContext(HomeContext);
  const { setBookedHotel } = useContext(GeneralContext);
  const locale = useLocale();

  const handleBookOffer = (offer) => {
    const newBookedHotel = {
      roomId: "",
      offerId: offer.id,
      roomType: offer["roomtype_" + locale],
      image: offer.image,
      price: offer.price,
      hotelName: offer["hotelname_" + locale],
      nightsNumber: offer.number_of_night,
      suhoor: offer.suhoor_price,
      breakfast: offer.breakfast_price,
    };

    localStorage.setItem("bookedHotel", JSON.stringify(newBookedHotel));
    setBookedHotel(newBookedHotel);
  };

  return (
    <section className={classes.main}>
      <h1 className={classes.title}>
        {locale === "en" ? "Ramadan Offers" : "عروض رمضان"}
      </h1>
      <p className={classes.description}>
        {locale === "en"
          ? "Book discounted stays during the holy month with exclusive offers for your spiritual journey."
          : "احجز إقامات مخفضة خلال الشهر الفضيل مع عروض حصرية لرحلتك الروحانية."}
      </p>
      <div className={classes.hotelCardsContainer}>
        {ramadanOffers.length
          ? ramadanOffers.map((offer) => {
              return (
                <OfferCard
                  key={offer.id}
                  image={offer.image}
                  offerDays={offer["title_" + locale]}
                  hotelName={offer["hotelname_" + locale]}
                  rooms={offer["roomtype_" + locale]}
                  cost={offer.price}
                  nights={offer.number_of_night}
                  onBookNowClick={handleBookOffer.bind(this, offer)}
                />
              );
            })
          : locale === "en"
          ? "There are no offers yet"
          : "لا يوجد عروض حتى الآن"}
      </div>
    </section>
  );
}

export default Offers;
