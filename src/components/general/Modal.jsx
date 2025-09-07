"use client";

import classes from "./Modal.module.css";

function Modal({ title, message, onClose, confirmText = "OK" }) {
  return (
    <div className={classes.overlay} role="dialog" aria-modal="true">
      <div className={classes.modal}>
        {/* Title intentionally hidden per request */}
        {message && <p className={classes.message}>{message}</p>}
        <button type="button" className={classes.button} onClick={onClose}>
          {confirmText}
        </button>
      </div>
    </div>
  );
}

export default Modal;


