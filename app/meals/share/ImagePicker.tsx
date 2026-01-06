"use client";
import { useRef } from "react";
import classes from "./imagePicker.module.css";
const ImagePicker = ({ name, label }: { name: string; label: string }) => {
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    imageInputRef.current?.click();
  };
  return (
    <div className={classes.picker}>
      <div className={classes.controls}>
        <input
          className={classes.input}
          type="file"
          ref={imageInputRef}
          name={name}
          accept="image/png, image/jpg"
        />
        <button type="button" onClick={handleClick} className={classes.button}>
          Pick an Image
        </button>
      </div>
    </div>
  );
};

export default ImagePicker;
