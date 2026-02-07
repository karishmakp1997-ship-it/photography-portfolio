import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import About from "./components/About";
import "./App.css";

export default function App(){
  return(
    <div className="app">
      <Navbar/>
      <Hero/>
      <Gallery/>
      <About/>
    </div>
  )
}
