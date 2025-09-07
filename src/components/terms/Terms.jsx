"use client";

import { useContext } from "react";
import classes from "./Terms.module.css";
import { useLocale } from "next-intl";
import Link from "next/link";
import Loader from "@/components/general/Loader";

import TermsContext from "@/store/terms-ctx";

function Terms() {
  const locale = useLocale();
  const { termsData } = useContext(TermsContext);

  return (
    <section className={`${classes.main} terms-page`}>
      {termsData.length === 0 ? (
        <Loader />
      ) : (
        <>
          <h1 className={classes.mainTitle}>
            {locale === "en" ? "Terms and Conditions" : "الشروط والأحكام"}
          </h1>
          {termsData.map((data) => {
            return (
              <div key={data.id}>
                <h2 className={classes.subTitle}>{data["title_" + locale]}</h2>
                {data["description_" + locale]
                  .split("\r\n")
                  .map((listItem, i, arr) => {
                    if (i === arr.length - 1) {
                      return (
                        <p key={i} className={classes.content}>
                          {listItem}
                        </p>
                      );
                    }

                    return (
                      <p key={i} className={classes.contactContent}>
                        {listItem}
                      </p>
                    );
                  })}
              </div>
            );
          })}

          <div>
            <h2 className={classes.subTitle}>
              {locale === "en" ? "Contact us" : "التواصل معنا"}
            </h2>
            <p className={classes.contactContent}>
              {locale === "en"
                ? "If you have any questions about our privacy policy, you can contact us via:"
                : "إذا كان لديك أي استفسارات حول سياسة الخصوصية الخاصة بنا، يمكنك التواصل معنا عبر:"}
            </p>
            <p className={classes.contactContent}>
              {locale === "en" ? "- Email: " : "- البريد الإلكتروني: "}
              <Link href="mailto:support@tawaaf.com">support@tawaaf.com</Link>
            </p>
            <p className={classes.content}>
              {locale === "en" ? "- Phone: " : "- الهاتف: "}
              <Link href="tel:+966501874525">+966501874525</Link>
            </p>
            <p className={classes.contentFooter}>
              {locale === "en"
                ? "Tawaf - We are committed to protecting your data and privacy."
                : "طواف - نلتزم بحماية بياناتك وخصوصيتك."}
            </p>
          </div>
        </>
      )}
    </section>
  );
}

export default Terms;
