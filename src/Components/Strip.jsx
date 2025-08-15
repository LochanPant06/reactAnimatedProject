import React from "react";

function Strip({ val}) {
  return (
    <div
     className="w-1/6 px-4 py-5 border-t-[1px] border-b-[1px] border-r-[1px] border-zinc-700 flex justify-between items center">
      <img
        className="w-[150px] h-[30px] object-cover"
        src={val.url}
        alt="error"
      />
      <span className="font-semibold text-white">{val.number}</span>
    </div>
  );
}

export default Strip;
