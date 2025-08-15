import React from "react";
import { MdOutlineCurrencyRuble } from "react-icons/md";
// npm install react-router-dom
import { Link } from "react-router-dom";
import Button from "./Button";

function Navbar() {
  return (
    <div className="max-w-screen-xl bg-black mx-auto py-3 flex justify-between items-center border-b-[1px] border-zinc-800">
<div className="nleft flex items-center text-zinc-600">
        <div className="w-[30px] h-[30px] rounded-full overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src="https://www.logoku.com/image/data/items/1690037377_logokucom_r-letter-sword-logo.jpg.webp"
          alt="error"
        />
      </div>
      <div className="Links text-sm flex items-center gap-14 ml-20">
        {["Home", "Work", "Culture", "", "News"].map((elem, index) =>
          elem.length == 0 ? (
            <span key={index}  className="w-[1px] h-8 bg-zinc-600"></span>
          ) : (
            <a
              key={index}
              className=" font-regular text-sm flex gap-1 items-center"
              href="#"
            >
              {index === 1 && (
                <span
                  style={{ boxShadow: "0 0 0.25em #00FF19 " }}
                  className="inline-block w-2 h-2 rounded-full bg-green-500"
                ></span>
              )}
              {elem}
            </a>
          )
        )}
      </div>
</div>
<div className="nRight">
  <Button/>
</div>
    </div>
  );
}

export default Navbar;

//** NOTE **

// span tag ko height width nahi de sakte hai per ek method se de sakte hai i.e  inline-block dene ke baad we can h&w

// kise bhi website se font kaise nikale  -> go to network and then font and select
