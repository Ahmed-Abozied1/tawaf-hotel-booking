import classes from "./SecTitle.module.css";

function SecTitle({ children, className }) {
  return <h2 className={`${classes.main} ${className}`}>{children}</h2>;
}

export default SecTitle;
