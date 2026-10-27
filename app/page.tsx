import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Place from "@/components/Place";
import Retreats from "@/components/Retreats";
import Stay from "@/components/Stay";
import Wellness from "@/components/Wellness";
import Food from "@/components/Food";
import Gallery from "@/components/Gallery";
import Planner from "@/components/Planner";
import Footer from "@/components/Footer";
import Reveals from "@/components/Reveals";
import Cursor from "@/components/Cursor";
import Shapes from "@/components/Shapes";
import Magnetic from "@/components/Magnetic";

export default function Home() {
  return (
    <>
      <Shapes />
      <Nav />
      <main>
        <Hero />
        <Place />
        <Retreats />
        <Stay />
        <Wellness />
        <Food />
        <Gallery />
        <Planner />
      </main>
      <Footer />
      <Reveals />
      <Magnetic />
      <Cursor />
    </>
  );
}
