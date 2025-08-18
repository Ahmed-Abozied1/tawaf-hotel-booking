"use client";

import { useContext } from "react";
import classes from "./Favourites.module.css";
import { useLocale } from "next-intl";

import HotelCard from "../general/HotelCard";

import GeneralContext from "@/store/general-ctx";

function Favourites() {
  const { favourites } = useContext(GeneralContext);
  const locale = useLocale();

  return (
    <section className={classes.main}>
      <h1 className={classes.title}>
        {locale === "en" ? "Favourites" : "الفنادق المفضلة"}
      </h1>
      <div className={classes.hotelCardsContainer}>
        {favourites.length
          ? favourites.map((fav) => {
            
              return (
                <HotelCard
                  key={fav.id}
                  hotelObj={fav}
                  hotelId={fav.id}
                  image={fav.image[0]}
                  imagesNumber={fav.image.length}
                  name={fav["name_" + locale]}
                  location={fav["possition_" + locale]}
                  starsNumber={fav.rate}
                  amenitiesNumber={fav.amenities.length}
                  averageRating={fav.average_rate}
                  reviewsNumber={fav.all_rates.length}
                  cost={fav.price}
                />
              );
            })
          : locale === "en"
          ? "There are no favorites yet"
          : "لا يوجد فنادق مفضلة حتى الآن"}
      </div>
    </section>
  );
}

export default Favourites;

