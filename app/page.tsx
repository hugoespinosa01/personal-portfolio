import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Experience from "@/components/home/Experience";
import Certifications from "@/components/home/Certifications";
import Quote from "@/components/home/Quote";
import AboutBanner from "@/components/home/AboutBanner";
import Skills from "@/components/home/Skills";
import LatestPosts from "@/components/home/LatestPosts";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Experience />
      <Certifications />
      <Quote />
      <AboutBanner />
      <Skills />
      <LatestPosts />
      <Contact />
    </>
  );
}
