import classes from "./Spinner.module.css";

function Spinner({ size = "medium", color = "primary", text = "" }) {
  return (
    <div className={classes.spinnerContainer}>
      <div className={`${classes.spinner} ${classes[size]} ${classes[color]}`}>
        <div className={classes.spinnerRing}></div>
        <div className={classes.spinnerRing}></div>
        <div className={classes.spinnerRing}></div>
      </div>
      {text && <p className={classes.spinnerText}>{text}</p>}
    </div>
  );
}

export default Spinner;
