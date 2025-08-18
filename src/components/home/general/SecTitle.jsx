import classes from "./SecTitle.module.css";

function SecTitle({ children }) {
  return <h2 className={classes.main}>{children}</h2>;
}

export default SecTitle;
