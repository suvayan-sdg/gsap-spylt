import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Message from "./sections/Message";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  return (
    <>
      <main>
        <Navbar />
        <Hero />
        <Message />
        <div className="h-dvh border"></div>
      </main>
    </>
  );
}
