import { useContext } from "react";
import classes from "./HotelResults.module.css";
import { useLocale } from "next-intl";
import Loader from "@/components/general/Loader";

import ModernHotelCard from "./ModernHotelCard";
import { hotelsData, filterHotels } from "@/data/hotels";
import HotelsContext from "@/store/hotels-ctx";

function HotelResults({ results, onShowMoreClick, isLoadingResults }) {
  const {
    currentResultsPage,
    totalResultsNumber,
    totalResultsPages,
    handleSearchHotels,
    loadingMoreResults,
    searchFilters,
  } = useContext(HotelsContext);
  const locale = useLocale();

  return (
    <div className={classes.hotelResults}>
      <div className={classes.hotelCardsContainer}>
        {isLoadingResults ? (
          <Loader />
        ) : (() => {
            // استخدام دالة الفلترة من الملف المنفصل  
            const filters = searchFilters || {
              destination: "Makkah",
              minPrice: 65,
              maxPrice: 10000,
              rating: 1,
              amenities: []
            };
            
            const filteredStaticHotels = filterHotels(filters);
            
            // إذا لم تجد فنادق مفلترة، اعرض رسالة
            if (!filteredStaticHotels || filteredStaticHotels.length === 0) {
              return (
                <div className={classes.noResults}>
                  <div>
                    <p>{locale === "en" ? "No search results" : "لا يوجد نتائج بحث"}</p>
                  </div>
                </div>
              );
            }

            // عرض الفنادق المفلترة
            return filteredStaticHotels.map((staticHotel, index) => {
              // استخدم البيانات الأصلية للفندق أو بيانات افتراضية
              const res = results.length > 0 ? (results[index % results.length] || { id: staticHotel.id }) : { id: staticHotel.id };

              // معالجة الصور: إذا كانت Array خذ الأولى، إذا كانت String استخدمها كما هي، وإلا استخدم صورة ثابتة
              const imageUrl = Array.isArray(res.image)
                ? (res.image[0] || staticHotel.image)
                : (typeof res.image === 'string' && res.image.trim() !== ''
                  ? res.image
                  : staticHotel.image);

              const imagesCount = Array.isArray(res.image) ? res.image.length : 1;
              
              return (
                <ModernHotelCard
                  key={staticHotel.id}
                  hotelObj={res}
                  hotelId={staticHotel.id}
                  image={imageUrl}
                  imagesNumber={imagesCount}
                  name={staticHotel[`name_${locale}`]}
                  location={staticHotel[`location_${locale}`]}
                  starsNumber={staticHotel.starsNumber}
                  amenitiesNumber={staticHotel.amenities?.length || 8}
                  averageRating={staticHotel.starsNumber}
                  reviewsNumber={res.all_rates?.length || 45}
                  originalPrice={staticHotel.originalPrice}
                  currentPrice={staticHotel.currentPrice}
                />
              );
            });
          })()}
        {loadingMoreResults && <Loader />}
        {currentResultsPage < totalResultsPages && results.length && (
          <button
            type="button"
            className={classes.showMoreBtn}
            onClick={onShowMoreClick}
          >
            {locale === "en" ? "Show More" : "عرض المزيد"}
          </button>
        )}
      </div>
    </div>
  );
}

export default HotelResults;