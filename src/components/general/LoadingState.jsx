import { useState, useEffect } from 'react';
import Spinner from './Spinner';
import classes from './LoadingState.module.css';

function LoadingState({ 
  isLoading, 
  children, 
  loadingText = "جاري التحميل...", 
  size = "medium",
  color = "primary",
  overlay = false,
  minHeight = "200px"
}) {
  if (!isLoading) {
    return children;
  }

  if (overlay) {
    return (
      <div className={classes.overlay}>
        <div className={classes.overlayContent}>
          <Spinner size={size} color={color} text={loadingText} />
        </div>
      </div>
    );
  }

  return (
    <div className={classes.container} style={{ minHeight }}>
      <Spinner size={size} color={color} text={loadingText} />
    </div>
  );
}

// Hook for managing loading state
export function useLoadingState(initialState = false) {
  const [isLoading, setIsLoading] = useState(initialState);
  
  const startLoading = () => setIsLoading(true);
  const stopLoading = () => setIsLoading(false);
  
  const withLoading = async (asyncFunction) => {
    try {
      startLoading();
      const result = await asyncFunction();
      return result;
    } finally {
      stopLoading();
    }
  };

  return {
    isLoading,
    startLoading,
    stopLoading,
    withLoading
  };
}

// Higher-order component for API calls
export function withLoadingState(WrappedComponent) {
  return function LoadingWrapper(props) {
    const { isLoading, withLoading } = useLoadingState();
    
    return (
      <LoadingState isLoading={isLoading}>
        <WrappedComponent 
          {...props} 
          isLoading={isLoading}
          withLoading={withLoading}
        />
      </LoadingState>
    );
  };
}

export default LoadingState;
