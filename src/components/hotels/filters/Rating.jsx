"use client";

import { useState } from "react";
import classes from "./Rating.module.css";

function Rating({ onRatingChange }) {
  const [rating, setRating] = useState("1+");

  return (
    <div className={classes.main}>
      <span
        className={`${classes.ratingNumber} ${
          rating === "1+" ? classes.active : ""
        }`}
        onClick={() => {
          setRating("1+");
          onRatingChange(1);
        }}
      >
        1+
      </span>
      <span
        className={`${classes.ratingNumber} ${
          rating === "2+" ? classes.active : ""
        }`}
        onClick={() => {
          setRating("2+");
          onRatingChange(2);
        }}
      >
        2+
      </span>
      <span
        className={`${classes.ratingNumber} ${
          rating === "3+" ? classes.active : ""
        }`}
        onClick={() => {
          setRating("3+");
          onRatingChange(3);
        }}
      >
        3+
      </span>
      <span
        className={`${classes.ratingNumber} ${
          rating === "4+" ? classes.active : ""
        }`}
        onClick={() => {
          setRating("4+");
          onRatingChange(4);
        }}
      >
        4+
      </span>
    </div>
  );
}

export default Rating;
