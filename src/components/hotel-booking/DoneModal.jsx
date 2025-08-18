import classes from "./DoneModal.module.css";
import Image from "next/image";
import { useRouter } from "@/i18n/routing";
import { useLocale } from "next-intl";

function DoneModal({ isShown, onCloseDoneModal }) {
  const locale = useLocale();
  const router = useRouter();

  const handleBackClick = () => {
    onCloseDoneModal();
    router.replace("/");
  };

  return (
    <>
      <div className={`${classes.backdrop} ${isShown ? classes.active : ""}`} />
      <div className={`${classes.main} ${isShown ? classes.active : ""}`}>
        <hr className={classes.topLine} />
        <Image
          className={classes.doneVector}
          src="/vectors/done.svg"
          alt="done"
          width="230"
          height="153"
        />
        <h2 className={classes.title}>
          {locale === "en"
            ? "Your booking is confirmed! 🎉"
            : "تم تأكيد حجزك! 🎉"}
        </h2>
        <p className={classes.description}>
          {locale === "en"
            ? "Thank you for choosing TAWAF. We're excited to host you!"
            : "نشكرك على اختيارك لطواف. نحن متحمسون لاستضافتك!"}
        </p>
        <button className={classes.backButton} onClick={handleBackClick}>
          {locale === "en" ? "Go Back" : "الرجوع"}
        </button>
      </div>
    </>
  );
}

export default DoneModal;
