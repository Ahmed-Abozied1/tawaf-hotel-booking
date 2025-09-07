import { useState } from 'react';
import Spinner from './Spinner';
import classes from './LoadingButton.module.css';

function LoadingButton({ 
  children, 
  onClick, 
  loading = false, 
  disabled = false,
  variant = "primary",
  size = "medium",
  loadingText = "جاري التحميل...",
  className = "",
  ...props 
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e) => {
    if (loading || isLoading || disabled) return;
    
    setIsLoading(true);
    try {
      if (onClick) {
        await onClick(e);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonLoading = loading || isLoading;
  const isButtonDisabled = disabled || isButtonLoading;

  return (
    <button
      className={`
        ${classes.button} 
        ${classes[variant]} 
        ${classes[size]} 
        ${isButtonLoading ? classes.loading : ''} 
        ${isButtonDisabled ? classes.disabled : ''} 
        ${className}
      `.trim()}
      onClick={handleClick}
      disabled={isButtonDisabled}
      {...props}
    >
      {isButtonLoading ? (
        <div className={classes.loadingContent}>
          <Spinner size="small" color="white" />
          <span>{loadingText}</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
}

export default LoadingButton;
