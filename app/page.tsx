import Image from "next/image";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <><Hero /><Navbar /><Project /><Contact /><Skills /><Footer /></>
  );
}
