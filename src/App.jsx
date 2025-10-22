import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MockupBottle from "./components/MockupBottle";
import Footer from "./components/Footer";
import Working from "./components/Working";
import MiddleInfo from "./components/MiddleInfo";
import Info from "./components/Info";
import Info2 from "./components/Info2";
import Review from "./components/Review";


gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const locoScroll = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
      lerp: 0.08,
      multiplier: 1,
      smartphone: { smooth: true },
      tablet: { smooth: true },
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(containerRef.current, {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.scrollTo(value, 0, 0)
          : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: containerRef.current.style.transform ? "transform" : "fixed",
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();

    return () => {
      locoScroll.destroy();
      ScrollTrigger.removeEventListener("refresh", () => locoScroll.update());
    };
  }, []);

  return (
    <main data-scroll-container ref={containerRef} className="scroll-container bg-[var(--main-bg-color)] relative flex gap-10 flex-col w-full h-[1000vh]">
      <Navbar  />
      <Hero/>
      <MockupBottle/>
      <Working/>
      <MiddleInfo/>
      <Info/>
      <Info2/>
      <Review/>
      <Footer/>
    </main>
  );
};

export default App;
