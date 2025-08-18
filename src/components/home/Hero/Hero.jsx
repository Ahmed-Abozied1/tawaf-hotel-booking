import classes from "./Hero.module.css";
import Image from "next/image";

function Hero() {
  return (
    <div className={classes.main}>
      <div className={classes.imageContainer}>
        <Image
          className={classes.img}
          src="/images/hero.jpeg"
          alt="طواف لخدمات الحج والعمرة"
          fill
        />
        <Image
          className={classes.imgResponsive}
          src="/images/hero-responsive.jpeg"
          alt="طواف لخدمات الحج والعمرة"
          fill
        />
      </div>
    </div>
  );
}

export default Hero;
