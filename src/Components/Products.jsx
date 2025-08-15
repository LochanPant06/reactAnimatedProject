import React, { useState } from "react";
import Product from "./Product";
import { motion } from "motion/react";

function Products() {
  var products = [
    {
      title: "Land Rover",
      discription:
        "The British marque Land Rover is the definitive name in luxury off-roading. Its vehicles, from the rugged Defender to the opulent Range Rover, masterfully blend go-anywhere capability with premium comfort and sophisticated design. Synonymous with adventure and elegance, a Land Rover is engineered to conquer both wild terrains and urban jungles.",
      live: true,
      case: false,
    },
    {
      title: "BMW",
      discription:
        "BMW, the German powerhouse, crafts vehicles centered on 'The Ultimate Driving Machine' philosophy. Renowned for precision engineering and driver-focused dynamics, every BMW offers an exhilarating experience. From the iconic 3 Series sports sedan to its powerful M-performance models, the brand represents a perfect fusion of athletic performance and modern luxury.",
      live: true,
      case: true,
    },
    {
      title: "Mustang",
      discription:
        "The Ford Mustang is the quintessential American muscle car, an icon of freedom and raw power. Since its debut, its aggressive styling, accessible performance, and signature V8 roar have captivated generations. More than just a car, the Mustang is a cultural symbol that continues to deliver thrilling, high-octane excitement.",
      live: true,
      case: false,
    },
  ];

  const [pos, setPos] = useState(23);

  const mover = (val) => {
    setPos(val * 23);
  };

  return (
    <div className="mt-32 relative">
      {products.map((elem, index) => (
        <Product val={elem} key={index} mover={mover} idx={index} />
      ))}
      <div className="w-full h-full absolute top-0 pointer-events-none ">
        <motion.div
          initial={{ y: pos, x: "-50%" }}
          animate={{ y: pos + `rem` }}
          transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5  }}
          className="window absolute left-1/3 w-[32rem] h-[23rem] bg-white-100 left-[44%] overflow-hidden"
        >
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5  }}
            className="w-full h-full bg-sky-100 left-[44%]"
          ></motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5  }}
            className="w-full h-full bg-sky-400 left-[44%]"
          ></motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5  }}
            className="w-full h-full bg-sky-600 left-[44%]"
          ></motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Products;

// pointer-event-none upper ke div ke neeche element select kar sakte hai

// https://easings.net/ => for transition



// resources downloader for adding videos 