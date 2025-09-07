import { useEffect, useState } from 'react';
import Spinner from './Spinner';
import classes from './LoadingOverlay.module.css';

function LoadingOverlay({ 
  isLoading, 
  text = "جاري التحميل...", 
  subtext = "",
  progress = null,
  onCancel = null,
  showCancel = false,
  size = "large",
  color = "primary",
  className = ""
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isLoading) {
      // Small delay to prevent flash for quick operations
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isLoading]);

  if (!isLoading || !isVisible) {
    return null;
  }

  return (
    <div className={`${classes.overlay} ${className}`}>
      <div className={classes.content}>
        <div className={classes.spinnerContainer}>
          <Spinner size={size} color={color} />
        </div>
        
        <div className={classes.textContainer}>
          <h3 className={classes.mainText}>{text}</h3>
          {subtext && (
            <p className={classes.subText}>{subtext}</p>
          )}
        </div>

        {progress !== null && (
          <div className={classes.progressContainer}>
            <div className={classes.progressBar}>
              <div 
                className={classes.progressFill}
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
            <span className={classes.progressText}>
              {Math.round(progress)}%
            </span>
          </div>
        )}

        {showCancel && onCancel && (
          <button 
            className={classes.cancelButton}
            onClick={onCancel}
          >
            إلغاء
          </button>
        )}
      </div>
    </div>
  );
}

// Page Loading Overlay
export function PageLoadingOverlay({ 
  isLoading, 
  text = "جاري تحميل الصفحة...",
  className = ""
}) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      text={text}
      size="extraLarge"
      color="primary"
      className={`${classes.pageOverlay} ${className}`}
    />
  );
}

// API Loading Overlay
export function ApiLoadingOverlay({ 
  isLoading, 
  text = "جاري معالجة الطلب...",
  showCancel = true,
  onCancel = null,
  className = ""
}) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      text={text}
      subtext="يرجى الانتظار..."
      size="large"
      color="primary"
      showCancel={showCancel}
      onCancel={onCancel}
      className={`${classes.apiOverlay} ${className}`}
    />
  );
}

// Upload Loading Overlay
export function UploadLoadingOverlay({ 
  isLoading, 
  progress = 0,
  text = "جاري رفع الملف...",
  onCancel = null,
  className = ""
}) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      text={text}
      progress={progress}
      showCancel={true}
      onCancel={onCancel}
      size="large"
      color="primary"
      className={`${classes.uploadOverlay} ${className}`}
    />
  );
}

// Form Submission Overlay
export function FormLoadingOverlay({ 
  isLoading, 
  text = "جاري حفظ البيانات...",
  className = ""
}) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      text={text}
      subtext="يرجى عدم إغلاق الصفحة"
      size="medium"
      color="primary"
      className={`${classes.formOverlay} ${className}`}
    />
  );
}

export default LoadingOverlay;
