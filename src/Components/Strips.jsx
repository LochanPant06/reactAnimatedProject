import React from "react";
import Strip from "./Strip";

function Strips() {
  var data = [
    {
      url: "https://i.pinimg.com/736x/ab/bf/dd/abbfdd1d732f0c4318c322c9ebf6a24a.jpg",
      number: 48,
    },
    { url: "https://wallpapercave.com/wp/wp1813162.jpg", number: 2 },
    { url: "https://cdn.wallpapersafari.com/9/87/jJy6DQ.jpg", number: 11 },
    {
      url: "https://i.pinimg.com/736x/ab/bf/dd/abbfdd1d732f0c4318c322c9ebf6a24a.jpg",
      number: 48,
    },
    { url: "https://wallpapercave.com/wp/wp1813162.jpg", number: 2 },
    { url: "https://cdn.wallpapersafari.com/9/87/jJy6DQ.jpg", number: 11 },
  ];

  // https://cdn.wallpapersafari.com/9/87/jJy6DQ.jpg

  return (
    <div className="flex items-center mt-20">
    {data.map((elem, index) => (
      <Strip val ={elem}/>
    ))}
    </div>
  );
} 

export default Strips;
