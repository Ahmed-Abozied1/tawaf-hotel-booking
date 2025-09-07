import { useState, useEffect } from 'react';
import classes from './ProgressIndicator.module.css';

function ProgressIndicator({ 
  progress = 0, 
  total = 100, 
  showPercentage = true, 
  showSteps = false,
  steps = [],
  currentStep = 0,
  size = "medium",
  color = "primary",
  animated = true,
  text = "",
  className = ""
}) {
  const [displayProgress, setDisplayProgress] = useState(0);
  
  // Calculate percentage
  const percentage = Math.min(100, Math.max(0, (progress / total) * 100));
  
  // Animate progress bar
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setDisplayProgress(percentage);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setDisplayProgress(percentage);
    }
  }, [percentage, animated]);

  // Determine if we're using steps
  const isStepMode = showSteps && steps.length > 0;
  const stepProgress = isStepMode ? ((currentStep + 1) / steps.length) * 100 : percentage;

  return (
    <div className={`${classes.container} ${classes[size]} ${className}`}>
      {/* Progress Bar */}
      <div className={classes.progressWrapper}>
        <div className={classes.progressTrack}>
          <div 
            className={`${classes.progressFill} ${classes[color]} ${animated ? classes.animated : ''}`}
            style={{ width: `${isStepMode ? stepProgress : displayProgress}%` }}
          />
        </div>
        
        {/* Progress Text */}
        <div className={classes.progressText}>
          {text && <span className={classes.progressLabel}>{text}</span>}
          {showPercentage && (
            <span className={classes.percentage}>
              {Math.round(isStepMode ? stepProgress : displayProgress)}%
            </span>
          )}
        </div>
      </div>

      {/* Steps Indicator */}
      {isStepMode && (
        <div className={classes.stepsContainer}>
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`${classes.step} ${
                index <= currentStep ? classes.completed : 
                index === currentStep + 1 ? classes.current : 
                classes.pending
              }`}
            >
              <div className={classes.stepCircle}>
                {index < currentStep ? (
                  <span className={classes.checkmark}>✓</span>
                ) : (
                  <span className={classes.stepNumber}>{index + 1}</span>
                )}
              </div>
              <span className={classes.stepLabel}>{step}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Circular Progress Indicator
export function CircularProgress({ 
  progress = 0, 
  size = 60, 
  strokeWidth = 4, 
  color = "primary",
  showPercentage = true,
  text = "",
  className = ""
}) {
  const [displayProgress, setDisplayProgress] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayProgress(progress);
    }, 100);
    return () => clearTimeout(timer);
  }, [progress]);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (displayProgress / 100) * circumference;

  return (
    <div className={`${classes.circularContainer} ${className}`}>
      <div className={classes.circularWrapper} style={{ width: size, height: size }}>
        <svg
          className={classes.circularSvg}
          width={size}
          height={size}
        >
          {/* Background circle */}
          <circle
            className={classes.circularBackground}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            className={`${classes.circularProgress} ${classes[color]}`}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>
        
        {/* Center content */}
        <div className={classes.circularContent}>
          {showPercentage && (
            <span className={classes.circularPercentage}>
              {Math.round(displayProgress)}%
            </span>
          )}
          {text && (
            <span className={classes.circularText}>{text}</span>
          )}
        </div>
      </div>
    </div>
  );
}

// Step Progress Indicator
export function StepProgress({ 
  steps = [], 
  currentStep = 0, 
  orientation = "horizontal",
  size = "medium",
  color = "primary",
  className = ""
}) {
  return (
    <div className={`${classes.stepProgressContainer} ${classes[orientation]} ${classes[size]} ${className}`}>
      {steps.map((step, index) => (
        <div key={index} className={classes.stepItem}>
          <div className={classes.stepConnector} />
          <div 
            className={`${classes.stepCircle} ${classes[color]} ${
              index < currentStep ? classes.completed : 
              index === currentStep ? classes.current : 
              classes.pending
            }`}
          >
            {index < currentStep ? (
              <span className={classes.checkmark}>✓</span>
            ) : (
              <span className={classes.stepNumber}>{index + 1}</span>
            )}
          </div>
          <div className={classes.stepContent}>
            <span className={classes.stepTitle}>{step.title || step}</span>
            {step.description && (
              <span className={classes.stepDescription}>{step.description}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProgressIndicator;
