import classes from "./Rating.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

function Rating({ rating, isBeg, interactive = false, onRatingChange }) {
  const locale = useLocale();

  const handleStarClick = (starIndex) => {
    if (interactive && onRatingChange) {
      onRatingChange(starIndex + 1);
    }
  };

  const renderStars = () => {
    return Array(5)
      .fill("")
      .map((_, i) => (
        <Image
          key={i}
          src={i < rating ? "/icons/star.svg" : "/icons/star-outline.svg"}
          alt={i < rating ? "filled star" : "empty star"}
          width="16"
          height="16"
          className={`${classes.star} ${interactive ? classes.interactive : ""}`}
          onClick={() => handleStarClick(i)}
        />
      ));
  };

  if (interactive) {
    return (
      <div className={`${classes.rating} ${classes.interactiveRating}`}>
        <div className={classes.stars}>
          {renderStars()}
        </div>
        {rating > 0 && (
          <span className={classes.ratingText}>
            {locale === "en" ? `${rating} out of 5` : `${rating} من 5`}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`${classes.rating} ${isBeg ? classes.beg : ""}`}>
      <span className={classes.stars}>
        {Array(rating)
          .fill("")
          .map((el, i) => (
            <Image
              key={i}
              src="/icons/star.svg"
              alt="star"
              width="16"
              height="16"
              className={classes.star}
            />
          ))}
      </span>
      {locale === "en" ? rating + " Star Hotel" : `فندق ${rating} نجوم`}
    </div>
  );
}

export default Rating;
