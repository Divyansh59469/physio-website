import Hero from "../components/Hero";
import Intro from "../components/Intro";
import Services from "../components/Services";
import Approaches from "../components/Approaches";
import Experts from "../components/Experts";
import CardSection from "../components/CardSection";
import CallToAction from "../components/CallToAction";
import { testimonials, facilities } from "../data/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Approaches />
      <Experts />
      <CardSection heading="What patients say" items={testimonials} />
      <CardSection heading="Our facilities" items={facilities} soft />
      <CallToAction />
    </>
  );
}