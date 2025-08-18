import { useContext } from "react";
import { useLocale } from "next-intl";
import classes from "./Overview.module.css";

import Title from "../general/SecTitle";

import HotelDetailsContext from "@/store/hotel-details-ctx";

import evaluateRating from "@/utils/evaluate-rating";

function Overview() {
  const { hotelDetails } = useContext(HotelDetailsContext);
  const locale = useLocale();

  return (
    <section className={classes.main}>
      <div className={classes.grid}>
        <Title className={classes.title}>
          {locale === "en" ? "Overview" : "لمحة عامة"}
        </Title>
        <p className={classes.description}>
          {hotelDetails["overview_" + locale]}
        </p>
        <div className={classes.hotelFeatures}>
          {/* <div className={classes.ratingBox}>
            <span className={classes.ratingNumber}>
              {hotelDetails.average_rate}
            </span>
            <b className={classes.ratingReview}>
              {evaluateRating(parseFloat(hotelDetails.average_rate), locale)}
            </b>
            <span className={classes.reviewsNumber}>
              {hotelDetails.all_rates.length}{" "}
              {locale === "en" ? "reviews" : "مراجعة"}
            </span>
          </div> */}
          {hotelDetails.features.map((feature) => {
            return (
              <div key={feature.id} className={classes.feature}>
                {feature["name_" + locale]}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Overview;
