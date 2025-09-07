import classes from './SkeletonLoader.module.css';

function SkeletonLoader({ 
  variant = "text", 
  width = "100%", 
  height = "20px", 
  lines = 1,
  className = "",
  animated = true 
}) {
  const renderSkeleton = () => {
    switch (variant) {
      case 'text':
        return Array.from({ length: lines }, (_, index) => (
          <div 
            key={index}
            className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''}`}
            style={{ 
              width: index === lines - 1 ? '60%' : width,
              height: height 
            }}
          />
        ));
      
      case 'circular':
        return (
          <div 
            className={`${classes.skeleton} ${classes.circular} ${animated ? classes.animated : ''}`}
            style={{ width, height }}
          />
        );
      
      case 'rectangular':
        return (
          <div 
            className={`${classes.skeleton} ${classes.rectangular} ${animated ? classes.animated : ''}`}
            style={{ width, height }}
          />
        );
      
      case 'card':
        return (
          <div className={`${classes.card} ${className}`}>
            <div className={`${classes.skeleton} ${classes.rectangular} ${animated ? classes.animated : ''} ${classes.cardImage}`} />
            <div className={classes.cardContent}>
              <div className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''} ${classes.cardTitle}`} />
              <div className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''} ${classes.cardSubtitle}`} />
              <div className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''} ${classes.cardDescription}`} />
            </div>
          </div>
        );
      
      case 'table':
        return (
          <div className={`${classes.table} ${className}`}>
            <div className={classes.tableHeader}>
              {Array.from({ length: 4 }, (_, index) => (
                <div 
                  key={index}
                  className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''} ${classes.tableHeaderCell}`}
                />
              ))}
            </div>
            {Array.from({ length: 5 }, (_, rowIndex) => (
              <div key={rowIndex} className={classes.tableRow}>
                {Array.from({ length: 4 }, (_, colIndex) => (
                  <div 
                    key={colIndex}
                    className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''} ${classes.tableCell}`}
                  />
                ))}
              </div>
            ))}
          </div>
        );
      
      case 'list':
        return (
          <div className={`${classes.list} ${className}`}>
            {Array.from({ length: lines }, (_, index) => (
              <div key={index} className={classes.listItem}>
                <div className={`${classes.skeleton} ${classes.circular} ${animated ? classes.animated : ''} ${classes.listAvatar}`} />
                <div className={classes.listContent}>
                  <div className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''} ${classes.listTitle}`} />
                  <div className={`${classes.skeleton} ${classes.text} ${animated ? classes.animated : ''} ${classes.listSubtitle}`} />
                </div>
              </div>
            ))}
          </div>
        );
      
      default:
        return (
          <div 
            className={`${classes.skeleton} ${classes.rectangular} ${animated ? classes.animated : ''}`}
            style={{ width, height }}
          />
        );
    }
  };

  return (
    <div className={`${classes.container} ${className}`}>
      {renderSkeleton()}
    </div>
  );
}

// Hotel Card Skeleton
export function HotelCardSkeleton({ className = "" }) {
  return (
    <div className={`${classes.hotelCard} ${className}`}>
      <div className={`${classes.skeleton} ${classes.animated} ${classes.hotelImage}`} />
      <div className={classes.hotelContent}>
        <div className={classes.hotelHeader}>
          <div className={`${classes.skeleton} ${classes.animated} ${classes.hotelTitle}`} />
          <div className={`${classes.skeleton} ${classes.animated} ${classes.hotelRating}`} />
        </div>
        <div className={`${classes.skeleton} ${classes.animated} ${classes.hotelLocation}`} />
        <div className={classes.hotelAmenities}>
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className={`${classes.skeleton} ${classes.animated} ${classes.amenity}`} />
          ))}
        </div>
        <div className={classes.hotelFooter}>
          <div className={classes.hotelPrice}>
            <div className={`${classes.skeleton} ${classes.animated} ${classes.price}`} />
            <div className={`${classes.skeleton} ${classes.animated} ${classes.originalPrice}`} />
          </div>
          <div className={`${classes.skeleton} ${classes.animated} ${classes.bookButton}`} />
        </div>
      </div>
    </div>
  );
}

// Booking Form Skeleton
export function BookingFormSkeleton({ className = "" }) {
  return (
    <div className={`${classes.bookingForm} ${className}`}>
      <div className={`${classes.skeleton} ${classes.animated} ${classes.formTitle}`} />
      <div className={classes.formFields}>
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className={classes.formField}>
            <div className={`${classes.skeleton} ${classes.animated} ${classes.fieldLabel}`} />
            <div className={`${classes.skeleton} ${classes.animated} ${classes.fieldInput}`} />
          </div>
        ))}
      </div>
      <div className={`${classes.skeleton} ${classes.animated} ${classes.submitButton}`} />
    </div>
  );
}

export default SkeletonLoader;
