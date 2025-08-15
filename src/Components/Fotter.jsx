import React from "react";

function Fotter() {
  return (
    <div className="w-full">
      <div className="max-w-screen-xl mx-auto py-10 flex gap-32">
        <div className="basis-1/2">
          <h1 className="text-[11rem] font-semibold leading-none tracking-tight">
            carBrand.
          </h1>
        </div>
        <div className="basis-1/2 flex gap-4">
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500 capitalize">Social</h4>
            {["instagram", "twitter", "(?)", "LinkedIn"].map((item, index) => (
              <a className="block mt-2 capitalize text-zinc-600" href="#">
                {item}
              </a>
            ))}
          </div>
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500 capitalize">Network</h4>
            {["instagram", "twitter", "(?)", "LinkedIn"].map((item, index) => (
              <a className="block mt-2 capitalize text-zinc-600" href="#">
                {item}
              </a>
            ))}
          </div>
          <div className="basis-1/2 flex flex-col items-center">
            <p className="text-right">
The finest cars blend relentless innovation with timeless design, creating not just transport, but a lasting legacy on wheels.
            </p>
            <img src="https://dcassetcdn.com/design_img/3115741/638410/638410_17695110_3115741_846aed4d_image.png" className="w-32 mt-10" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Fotter;
