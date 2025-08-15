import React from "react";
import Navbar from "./Components/Navbar";
import Work from "./Components/Work";
import Strips from "./Components/Strips";
import Products from "./Components/Products";
import Marquees from "./Components/Marquees";
import Cards from "./Components/Cards";
import Fotter from "./Components/Fotter";


import LocomotiveScroll from "locomotive-scroll";   //for providing smoothness to website

function App() {
  const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className='bg-black font-["satoshi"] text-white'>
      <Navbar></Navbar>
      <Work></Work>
      <Strips></Strips>
      <Products></Products>
      <Marquees></Marquees>
      <Cards></Cards>
      <Fotter></Fotter>
    </div>
  );
}

export default App;

//  time 1:16:00
