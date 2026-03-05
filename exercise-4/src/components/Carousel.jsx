import React from "react";
import { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [image, setImage] = useState(images[0]);
  const [index, setIndex] = useState(0);

  /* You will need to hanle the click on left and right button */
  const moveRight = () => {
    if(index + 1 === images.length){
      setIndex(0);
    } else {
      setIndex( index + 1);
    }
  }

  const moveLeft = () => {
    if(index - 1 < 0){
      setIndex(images.length - 1);
    } else {
      setIndex( index - 1);
    }
  }

  /* You will need to manage the cases when we are on the last image or first image*/

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" 
        onClick={moveLeft}
      />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[index].src} alt={images[index].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" 
      onClick={moveRight}
      />
    </div>
  );
};
