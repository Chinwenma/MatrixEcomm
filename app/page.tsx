// import Image from "next/image";

import About from "./component/About/About";
import Contact from "./component/Contact/Contact";
import Footer from "./component/Footer/Footer";
import Home from "./component/Home/Home";
import News from "./component/NewsAndEvents/News";
import Services from "./component/Services/Services";


export default function page() {
  return (
    <>
      <Home />
      <About />
      <Services />
      <News />
      <Contact />
      <Footer />
    </>
  );
}
