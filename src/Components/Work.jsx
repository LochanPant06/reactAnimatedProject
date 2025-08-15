import React, { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { image } from "motion/react-client";

function Work() {
  const [images, setImages] = useState([
    {
      url: "https://images.unsplash.com/photo-1506671753197-8d137cc5d53c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
      top: "50%",
      left: "50%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1611001871555-1a09975c1975?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      top: "33%",
      left: "44%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1609520505218-7421df70121d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTYzfHxjYXJ8ZW58MHx8MHx8fDA%3D",
      top: "30%",
      left: "65%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1625231334168-35067f8853ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA4fHxjYXJ8ZW58MHx8MHx8fDA%3D",
      top: "45%",
      left: "70%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1532931899774-fbd4de0008fb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjk1fHxjYXJ8ZW58MHx8MHx8fDA%3D",
      top: "50%",
      left: "45%",
      isActive: false,
    },
    {
      url: "https://plus.unsplash.com/premium_photo-1737182592549-0c83f93e2903?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzAyfHxjYXJ8ZW58MHx8MHx8fDA%3D",
      top: "38%",
      left: "55%",
      isActive: false,
    },
  ]);

  const { scrollYProgress } = useScroll();

  scrollYProgress.on("change", (data) => {
    function imagesShow(arr) {
      setImages((prev) =>
        prev.map((item, index) =>
          arr.indexOf(index) === -1
            ? { ...item, isActive: false }
            : { ...item, isActive: true }
        )
      );
    }

    switch (Math.floor(data * 100)) {
      case 0:
        imagesShow([]);
        break;
      case 1:
        imagesShow([0]);
        break;
      case 3:
        imagesShow([0, 1, 2]);
        break;
      case 5:
        imagesShow([0, 1, 2, 3]);
        break;
      case 7:
        imagesShow([0, 1, 2, 3, 4]);
        break;
      case 9:
        imagesShow([0, 1, 2, 3, 4, 5]);
        break;
      // case 6:
      //   imagesShow([0, 1, 2, 3, 4, 5,6]);
      //   break;

    }
  });

  return (
    <div className="w-full mt-20">
      <div className="max-w-screen-xl mx-auto text-center relative">
        <h1 className="text-[28vw] leading-none text-white tracking-tight font-medium select-none">
          WORK
        </h1>
        <div className="absolute top-0 w-full h-full ">
          {images.map(
            (elem, index) =>
              elem.isActive && (
                <img
                  key={index}
                  className=" absolute w-[190px] h-[190px] object-cover"
                  src={elem.url}
                  style={{ top: elem.top, left: elem.left }}
                  alt="error"
                />
              )
          )}
        </div>
      </div>
    </div>
  );
}

export default Work;

// note    map mai always return use hoga
