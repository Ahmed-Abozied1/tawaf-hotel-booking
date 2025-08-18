"use client";

import { useRef, useContext } from "react";
import classes from "./Reviews.module.css";
import { useTranslations, useLocale } from "next-intl";

import SecHeader from "../general/SecHeader";
import Title from "../general/SecTitle";
import Desc from "../general/SecDesc";
import ReviewCard from "./ReviewCard";
import Loader from "@/components/general/Loader";

import HomeContext from "@/store/home-ctx";

function Reviews() {
  const { reviews } = useContext(HomeContext);
  const t = useTranslations("HomePage.Reviews");
  const locale = useLocale();
  const sliderRef = useRef(null);

  return (
    <section className={classes.main} id="home-page-reviews">
      <div className={classes.grid}>
        <SecHeader
          sliderElement={reviews.length ? sliderRef.current : null}
          normalCardSize={465}
          responsiveCardSize={280}
        >
          <Title>{t("title")}</Title>
          <Desc>{t("desc")}</Desc>
        </SecHeader>

        <div className={classes.reviewsContainer} ref={sliderRef}>
          {reviews.length ? (
            reviews.map((review) => (
              <ReviewCard
                key={review.id}
                title={review["comment_" + locale]}
                description={review["description_" + locale]}
                rating={review.rate}
                name={review["name_" + locale]}
                position={review["possition_" + locale]}
              />
            ))
          ) : (
            <Loader />
          )}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
