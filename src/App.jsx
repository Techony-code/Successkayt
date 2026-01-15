import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Partners from "./components/Partners";
import Engagements from "./components/Engagements";
// import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Partners />
      <Engagements />
      {/* <Team /> */}
      <Contact />
      <Footer />
    </>
  );
}

export default App;