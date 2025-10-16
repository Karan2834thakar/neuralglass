import React from "react";
import Background from "./components/Background";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Showcase from "./components/Showcase";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Background />
      <Header />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
