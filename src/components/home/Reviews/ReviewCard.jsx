import classes from "./ReviewCard.module.css";
import Image from "next/image";

function ReviewCard({ title, description, rating, name, position }) {
  return (
    <div className={classes.main}>
      <h3 className={classes.title}>{title}</h3>
      <p className={classes.content}>{description}</p>
      <div className={classes.ratingStars}>
        {Array(rating)
          .fill(0)
          .map((star, i) => (
            <Image
              key={i}
              src="/icons/star.svg"
              alt="star"
              width="24"
              height="24"
            />
          ))}
      </div>
      <div className={classes.nameAndPosition}>
        <h5 className={classes.name}>{name}</h5>
        <p className={classes.position}>{position}</p>
      </div>
    </div>
  );
}

export default ReviewCard;
