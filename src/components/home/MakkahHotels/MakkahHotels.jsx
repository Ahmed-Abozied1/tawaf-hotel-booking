"use client";

import { useRef, useContext, useEffect } from "react";
import { useRouter } from "@/i18n/routing";
import classes from "./MakkahHotels.module.css";
import { useTranslations, useLocale } from "next-intl";

import SecHeader from "../general/SecHeader";
import Title from "../general/SecTitle";
import Desc from "../general/SecDesc";
import HotelCard from "./HotelCard";
import Loader from "@/components/general/Loader";

import HomeContext from "@/store/home-ctx";
import GeneralContext from "@/store/general-ctx";
import HotelsContext from "@/store/hotels-ctx";
import HotelDetailsContext from "@/store/hotel-details-ctx";

function MakkahHotels() {
  const { adHotels, adTitle, adDescription } = useContext(HomeContext);
  const { stayDetails, storeStayDetails } = useContext(GeneralContext);
  const { addSearchFilter } = useContext(HotelsContext);
  const { getHotelDetails } = useContext(HotelDetailsContext);
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("HomePage.Hotels");
  const sliderRef = useRef(null);

  return (
    <section className={classes.main} id="home-page-hotels">
      <div className={classes.grid}>
        <SecHeader
          sliderElement={adHotels.length ? sliderRef.current : null}
          normalCardSize={464}
          responsiveCardSize={354}
          showViewMore
          onViewMoreClick={() => {
            // change destination of stay details to Makkah
            storeStayDetails({
              ...stayDetails,
              destination: "Makkah",
            });

            // add search filters to stay details
            addSearchFilter("destination", "Makkah");

            router.push("/hotels");
          }}
        >
          <Title>{adTitle}</Title>
          <Desc>{adDescription}</Desc>
        </SecHeader>

        <div className={classes.hotelsContainer} ref={sliderRef}>
          {adHotels.length ? (
            adHotels.map((hotel) => {
              return (
                <HotelCard
                  key={hotel.id}
                  image={hotel.image[0]}
                  hotelName={hotel["name_" + locale]}
                  location={hotel["possition_" + locale]}
                  rating={hotel.rate}
                  cost={hotel.price}
                  discountPrice={hotel.discount_price}
                  onClick={() => {
                    getHotelDetails(hotel.id);
                    router.push("/hotel-details");
                  }}
                />
              );
            })
          ) : (
            <Loader />
          )}
        </div>
      </div>
    </section>
  );
}

export default MakkahHotels;
