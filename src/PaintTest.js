import { useState } from "react";
import "./styles.css";
import { randomNumSeeded, currentDateAsInteger, RNG } from "./random.js";

export function Painting({ imgSrc, imgWidth, imgHeight, tries, style }) {
  // const [rectStyle, setRectStyle] = useState();
  const width = 800;
  const height = 548;

  const squareSideLength = 100 + 50 * tries;
  const currentStyle = generateStyle(width, height, squareSideLength);
  // Find out how to show border even when CSS clip is on. Maybe make parent container
  // with 0 margins/padding?

  function calculateRandomSquareSeeded(width, height, squareSize) {
    let seededRNG = RNG(currentDateAsInteger());
    const maxX = width - squareSize;
    const maxY = height - squareSize;
    const randomX = Math.floor(seededRNG() * (maxX + 1));
    const randomY = Math.floor(seededRNG() * (maxY + 1));
    // top right bottom left
    return `rect(${randomY}px,${randomX + squareSize}px,${
      randomY + squareSize
    }px,${randomX}px)`;
  }

  function generateStyle(width, height, squareSize) {
    return {
      position: "absolute",
      left: "0",
      clip: calculateRandomSquareSeeded(width, height, squareSize),
      display: "block",
    };
  }

  return (
    <>
      <br />
      <img
        src={imgSrc}
        className="Painting"
        style={currentStyle}
        alt="Painting"
      />
    </>
  );
}
