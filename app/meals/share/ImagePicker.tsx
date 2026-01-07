"use client";
import { ChangeEvent, useRef, useState } from "react";
import classes from "./imagePicker.module.css";
import Image from "next/image";
const ImagePicker = () => {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [pickedImage, setPickedImage] = useState<string | null>(null);

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) {
      setPickedImage(null);
      return;
    }
    const file = e.target.files[0];
    const fileReader = new FileReader();
    fileReader.onload = () => {
      if (typeof fileReader.result === "string") {
        setPickedImage(fileReader.result);
      }
    };
    fileReader.readAsDataURL(file);
  };
  return (
    <div className={classes.picker}>
      <div className={classes.controls}>
        <input
          className={`${classes.input}`}
          type="file"
          ref={imageInputRef}
          name="image"
          accept="image/png, image/jpg"
          onChange={handleImage}
          required
        />
        <div className={classes.preview}>
          {!pickedImage && <p>No image picked yet.</p>}
          {pickedImage && (
            <Image
              src={pickedImage || ""}
              alt="An image picked by the usesr."
              fill
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ImagePicker;
