"use client";

import { useLocale } from "next-intl";
import classes from "./Reviews.module.css";
import ReviewRow from "./ReviewRow";
import ReviewForm from "./ReviewForm";
import Pagination from "./Pagination";

function Reviews({ hotel, reviews, onReviewSubmit }) {
  const locale = useLocale();

  // Sample reviews data - you can replace this with real data
  const sampleReviews = [
    {
      id: 1,
      user: {
        name: "أحمد محمد",
        avatar: "/images/reviewer.jpeg",
        rating: 5
      },
      date: "2024-01-15",
      rating: 5,
      comment: "فندق ممتاز وخدمة رائعة، الموقع مثالي قريب من الحرم",
      helpful: 12
    },
    {
      id: 2,
      user: {
        name: "Sarah Johnson",
        avatar: "/images/reviewer-0.jpeg",
        rating: 4
      },
      date: "2024-01-10",
      rating: 4,
      comment: "Great hotel with excellent amenities. The staff was very friendly and helpful.",
      helpful: 8
    },
    {
      id: 3,
      user: {
        name: "محمد علي",
        avatar: "/images/user.png",
        rating: 5
      },
      date: "2024-01-08",
      rating: 5,
      comment: "أفضل فندق في المنطقة، نظافة ممتازة وأسعار معقولة",
      helpful: 15
    }
  ];

  // Handle different review data structures
  let currentReviews = sampleReviews;
  
  if (reviews) {
    if (Array.isArray(reviews)) {
      // If reviews is already an array
      currentReviews = reviews;
    } else if (reviews.customerreviews && Array.isArray(reviews.customerreviews)) {
      // If reviews has customerreviews array (from context)
      currentReviews = reviews.customerreviews.map(review => ({
        id: review.id,
        user: {
          name: review.name,
          avatar: review.image || "/images/user.png",
          rating: review.rate
        },
        date: "2024-01-15", // Default date since it's not in the data
        rating: review.rate,
        comment: review.description,
        helpful: Math.floor(Math.random() * 20) + 1 // Random helpful count
      }));
    }
  }

  // Ensure currentReviews is always an array
  if (!Array.isArray(currentReviews)) {
    currentReviews = sampleReviews;
  }

  return (
    <div className={classes.main}>
      <div className={classes.container}>
        {/* Reviews Header */}
        <div className={classes.header}>
          <h2 className={classes.title}>
            {locale === "en" ? "Guest Reviews" : "تقييمات الضيوف"}
          </h2>
          <div className={classes.stats}>
            <div className={classes.rating}>
              <span className={classes.ratingNumber}>4.8</span>
              <span className={classes.ratingText}>
                {locale === "en" ? "out of 5" : "من 5"}
              </span>
            </div>
            <div className={classes.reviewCount}>
              <span className={classes.countNumber}>{currentReviews.length}</span>
              <span className={classes.countText}>
                {locale === "en" ? "reviews" : "تقييم"}
              </span>
            </div>
          </div>
        </div>

        {/* Review Form */}
        <ReviewForm hotel={hotel} onSubmit={onReviewSubmit} />

        {/* Reviews List */}
        <div className={classes.reviewsList}>
          {currentReviews.map((review) => (
            <ReviewRow key={review.id} review={review} />
          ))}
        </div>

        {/* Pagination */}
        {currentReviews.length > 5 && (
          <Pagination 
            currentPage={1} 
            totalPages={3} 
            onPageChange={() => {}} 
          />
        )}
      </div>
    </div>
  );
}

export default Reviews;
