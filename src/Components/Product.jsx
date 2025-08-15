import React from "react";
import Button from "./Button";


function Product({ val, key, mover, idx }) {
  return (
    <div key={key} className="w-full py-10 h-[23rem] ">
      <div
        onMouseEnter={() => {
          mover(idx);
        }}
        className="max-w-screen-xl mx-auto text-white flex items-center justify-between"
      >
        <h1 className="text-6xl capitalized font-medium">{val.title}</h1>
        <div className="dets w-1/3">
          <p className="mb-10">{val.discription}</p>
          <div className="flex items-center gap-5">
            {val.live && <Button />}
            {val.case && <Button title="Case Study" />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
