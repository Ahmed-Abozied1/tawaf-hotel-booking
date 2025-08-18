import classes from "./NavColumn.module.css";
import { Link } from "@/i18n/routing";

function NavColumn({ title, links }) {
  return (
    <div className={classes.main}>
      <h4 className={classes.title}>{title}</h4>
      <div className={classes.linksContainer}>
        {links.map((link, i) => {
          return (
            <Link key={i} href={link.href}>
              {link.text}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default NavColumn;
