import { Hero } from "@/components/sections/Hero";
import { RecentWork } from "@/components/sections/RecentWork";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Industries } from "@/components/sections/Industries";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqs } from "@/lib/data";
import { faqSchema } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Hero />
      <RecentWork />
      <Services />
      <WhyChooseUs />
      <Projects />
      <Testimonials />
      <About />
      <TechStack />
      <Process />
      <Industries />
      <FAQ />
      <Contact />
    </>
  );
}
