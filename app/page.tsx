import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import About from "./components/sections/About";
import Banner from "./components/sections/Banner";
import Gallery from "./components/sections/Gallery";
import Hero from "./components/sections/Hero";
import QuoteForm from "./components/sections/QuoteForm";
import Services from "./components/sections/Services";
import Stats from "./components/sections/Stats";
import WhyChooseUs from "./components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        {/* <Banner /> */}
        <Gallery />
        <WhyChooseUs />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
