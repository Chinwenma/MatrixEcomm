// import Image from "next/image";

import About from "./component/About/About";
import AboutComponent from "./component/About/AboutComponent";
import Contact from "./component/Contact/Contact";
import Footer from "./component/Footer/Footer";
import Home from "./component/Home/Home";
import News from "./component/NewsAndEvents/News";
import Services from "./component/Services/Services";


export default function page() {
  return (
    <>
      <Home />
      <AboutComponent />
      <Services />
      <News />
      <Contact />
      <Footer />
    </>
  );
}
