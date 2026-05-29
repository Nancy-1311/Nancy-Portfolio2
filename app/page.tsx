"use client";

import { useEffect, useState } from "react";

import Hero from "./components/hero";
import MouseGlow from "./components/common/MouseGlow";
import Particles from "./components/common/Particles";
import Navbar from "./components/common/Navbar";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Journey from "@/app/components/journey/Journey";
import Contact from "@/app/components/contact/Contact";
import Footer from "@/app/components/footer/Footer";
import Loader from "@/app/components/loader/Loader";
import Cursor from "@/app/components/cursor/Cursor";
import ScrollProgress from "@/app/components/progress/ScrollProgress";

export default function Home() {

  const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2200);

  return () => clearTimeout(timer);
}, []);

  return (
    <main className="bg-black text-white overflow-hidden">
      <ScrollProgress />
       <Cursor />
      <Loader isLoading={loading} />
      <MouseGlow />
         <Particles />
           <Navbar />
      <Hero />
      <About />
       <Skills />
       <Projects />
       <Journey />
       <Contact />
       <Footer />
    </main>
  );
}