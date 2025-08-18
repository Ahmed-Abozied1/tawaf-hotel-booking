import classes from "./Accordion.module.css";
import Image from "next/image";

function Accordion({ title, children }) {
  return (
    <div className={classes.main}>
      <div className={classes.header}>
        <h4 className={classes.title}>{title}</h4>
        {/* <Image
          className={classes.toggleBtn}
          src="/icons/chevron-down-black.svg"
          alt="chevron icon"
          width="24"
          height="24"
        /> */}
      </div>
      <div className={classes.body}>{children}</div>
    </div>
  );
}

export default Accordion;
