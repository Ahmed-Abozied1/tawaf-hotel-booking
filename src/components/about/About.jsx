import classes from "./About.module.css";
import { useTranslations } from "next-intl";

function About() {
  const t = useTranslations("AboutPage");

  return (
    <section className={`${classes.main} about-page`}>
      <h1 className={classes.mainTitle}>{t("title")}</h1>

      <p className={classes.content}>{t("privacyPolicy")}</p>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("privacyContent")}
      </p>

      <h2 className={classes.subTitle}>{t("informationCollection")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("informationCollectionDetails")}
      </p>

      <h2 className={classes.subTitle}>{t("howWeUse")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("howWeUseDetails")}
      </p>

      <h2 className={classes.subTitle}>{t("logFiles")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("logFilesDetails")}
      </p>

      <h2 className={classes.subTitle}>{t("gdpr")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("gdprDetails")}
      </p>

      <h2 className={classes.subTitle}>{t("children")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("childrenDetails")}
      </p>

      <h2 className={classes.subTitle}>{t("modifications")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("modificationsDetails")}
      </p>

      <h2 className={classes.subTitle}>{t("consent")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("consentDetails")}
      </p>

      <h2 className={classes.subTitle}>{t("contact")}</h2>
      <p className={classes.content} style={{ whiteSpace: "pre-line" }}>
        {t("contactDetails")}
      </p>
    </section>
  );
}

export default About;
