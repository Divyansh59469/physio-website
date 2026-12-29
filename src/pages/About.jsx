import AboutIntro from "../components/AboutIntro";
import Services from "../components/Services";
import Approaches from "../components/Approaches";
import Experts from "../components/Experts";
import CardSection from "../components/CardSection";
import CallToAction from "../components/CallToAction";
import { values, reasons, facilities } from "../data/content";

export default function About() {
  return (
    <>
      <AboutIntro />
      <CardSection heading="Who we are" items={values} soft />
      <Services />
      <Approaches />
      <Experts />
      <CardSection heading="Why choose us" items={reasons} />
      <CardSection heading="Facilities and patient care" items={facilities} soft />
      <CallToAction />
    </>
  );
}