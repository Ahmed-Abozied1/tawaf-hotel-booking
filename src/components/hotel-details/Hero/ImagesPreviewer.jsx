"use client";

import { useState } from "react";
import classes from "./ImagesPreviewer.module.css";
import Image from "next/image";

function ImagesPreviewer({ className, images, onClose, isCloseBtnHidden }) {
  const [previewedImage, setPreviewedImage] = useState(0);

  const handlePreviewImage = (imageId) => {
    setPreviewedImage(imageId);
  };

  return (
    <div className={`${classes.main} ${className}`}>
      {isCloseBtnHidden ? null : (
        <span className={classes.closeBtn} onClick={onClose}>
          <Image src="/icons/close.png" alt="close" width="24" height="24" />
        </span>
      )}

      <div className={classes.imagePreviewer}>
        <Image
          src={images[previewedImage]}
          alt={"hotel image " + (previewedImage + 1)}
          fill
          priority
          unoptimized
        />
      </div>

      <div className={classes.imagesGallery}>
        {images.map((image, i) => {
          return (
            <div
              key={i}
              className={`${classes.imgContainer} ${
                previewedImage === i ? classes.active : ""
              }`}
              onClick={handlePreviewImage.bind(this, i)}
            >
              <Image src={image} alt={"hotel image " + (i + 1)} fill />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ImagesPreviewer;
