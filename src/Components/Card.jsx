import { motion } from "motion/react";
import React from "react";
import { GoArrowRight } from "react-icons/go";



function Card({ width, start, para, hover = "false" }) {
  return (
    <motion.div whileHover={{backgroundColor: hover === "true" && "#7443ff",padding:"25px"}} className={`bg-zinc-800 w-1/2 p-5 rounded-xl  ${width} min-h-[30rem] flex flex-col justify-between`}>
      <div className="w-full">
        <div className="w-full flex items-center justify-between">
          <h3>One Heading</h3>
          <GoArrowRight />
        </div>
        <h1 className="text-2xl font-medium mt-5 ">Whatever heading</h1>
      </div>
      <div className="down w-full">
        {start === true && (
          <>
            <h1 className="text-6xl font-semibold tracking-tight leading-none">
              Start A P roject
            </h1>
            <button className="rounded-full py-2 px-5 mt-5 border-[1px] border-zinc-50">
              Contact Us
            </button>
          </>
        )}

        {para && (
          <>
            <p className="text-sm text-zinc-500 font-medium ">
              Lorem ipsum dolor, sit amet consectetur adipisicing.
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
}

export default Card;
