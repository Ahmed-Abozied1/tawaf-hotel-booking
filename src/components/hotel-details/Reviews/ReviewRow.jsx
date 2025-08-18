"use client";

import classes from "./ReviewRow.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";
import Rating from "@/components/general/Rating";

function ReviewRow({ review }) {
  const locale = useLocale();

  return (
    <div className={classes.main}>
      <div className={classes.imageContainer}>
        <Image 
          src={review.user.avatar || "/icons/user.png"} 
          alt={review.user.name} 
          width={48}
          height={48}
          className={classes.avatar}
        />
      </div>
      
      <div className={classes.reviewBody}>
        <div className={classes.reviewHeader}>
          <span className={classes.name}>{review.user.name}</span>
          <span className={classes.date}>{review.date}</span>
        </div>
        
        <div className={classes.ratingContainer}>
          <Rating rating={review.rating} />
        </div>
        
        <p className={classes.reviewContent}>{review.comment}</p>
        
        <div className={classes.reviewFooter}>
          <button className={classes.helpfulButton}>
            👍 {locale === "en" ? "Helpful" : "مفيد"} ({review.helpful})
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReviewRow;
