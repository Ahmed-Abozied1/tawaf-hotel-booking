"use client";

import { useEffect } from "react";
import classes from "./loading.module.css";

export default function Loading() {
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.classList.add("route-loading");
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.classList.remove("route-loading");
      }
    };
  }, []);

  return (
    <div className={classes.container} aria-busy="true" role="status">
      <div className={classes.spinner} />
    </div>
  );
}


