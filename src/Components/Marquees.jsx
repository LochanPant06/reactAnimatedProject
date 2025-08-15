import React from "react";
import Marquee from "./Marquee";
function Marquees() {
  var images = [
    [
      "https://live.staticflickr.com/8366/8594418651_b91680b01a_b.jpg",
      "https://static.vecteezy.com/system/resources/previews/020/336/454/non_2x/ford-logo-ford-icon-free-free-vector.jpg",
      "https://www.bmw-tunisia.com/content/dam/bmw/marketB4R1/bmw-tunisia_com/BMWM_XXL.jpg",
      "https://i.pinimg.com/736x/12/08/2c/12082c52a34506ee90676a7faa3a11ee.jpg",
      "https://static.vecteezy.com/system/resources/previews/020/500/045/non_2x/land-rover-brand-logo-car-symbol-design-british-automobile-illustration-with-black-background-free-vector.jpg",
      "https://live.staticflickr.com/8366/8594418651_b91680b01a_b.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkAgqm8-wh4vR6XhbJOX_YKRtoegTVu8yrSg&s",
      "https://static.vecteezy.com/system/resources/previews/020/927/360/non_2x/volvo-logo-brand-car-symbol-name-white-design-swedish-automobile-illustration-with-black-background-free-vector.jpg",
      "https://logos-world.net/wp-content/uploads/2020/05/Mercedes-Benz-Emblem.jpg",

      "https://cdn.vectorstock.com/i/1000v/81/98/ferrari-brand-logo-car-symbol-name-white-design-vector-46018198.jpg",
    ],
    [
      "https://live.staticflickr.com/8366/8594418651_b91680b01a_b.jpg",
      "https://static.vecteezy.com/system/resources/previews/020/336/454/non_2x/ford-logo-ford-icon-free-free-vector.jpg",
      "https://www.bmw-tunisia.com/content/dam/bmw/marketB4R1/bmw-tunisia_com/BMWM_XXL.jpg",
      "https://i.pinimg.com/736x/12/08/2c/12082c52a34506ee90676a7faa3a11ee.jpg",
      "https://static.vecteezy.com/system/resources/previews/020/500/045/non_2x/land-rover-brand-logo-car-symbol-design-british-automobile-illustration-with-black-background-free-vector.jpg",
      "https://live.staticflickr.com/8366/8594418651_b91680b01a_b.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkAgqm8-wh4vR6XhbJOX_YKRtoegTVu8yrSg&s",
      "https://static.vecteezy.com/system/resources/previews/020/927/360/non_2x/volvo-logo-brand-car-symbol-name-white-design-swedish-automobile-illustration-with-black-background-free-vector.jpg",
      "https://logos-world.net/wp-content/uploads/2020/05/Mercedes-Benz-Emblem.jpg",

      "https://cdn.vectorstock.com/i/1000v/81/98/ferrari-brand-logo-car-symbol-name-white-design-vector-46018198.jpg",
    ],
  ];

  return (
    <div className="py-20 mt-32 relative overflow-hidden">
      {images.map((items, index) => (
        <Marquee key={index} imagesUrl={items} direction ={index ===0 ? "left" :"rigth"} />
      ))}
    </div>
  );
}

export default Marquees;
