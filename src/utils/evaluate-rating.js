export default function evaluateRating(rating, locale) {
  if (locale === "en") {
    if (rating >= 4) {
      return "Excellent";
    } else if (rating >= 3) {
      return "Good";
    } else if (rating >= 2) {
      return "Average";
    } else {
      return "Poor";
    }
  } else {
    if (rating >= 4) {
      return "ممتاز";
    } else if (rating >= 3) {
      return "جيد";
    } else if (rating >= 2) {
      return "متوسط";
    } else {
      return "عادي";
    }
  }
}
