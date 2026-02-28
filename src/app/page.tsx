import Hero from "@/components/Hero";
import Profiles from "@/components/Profiles";
import Services from "@/components/Services";
import BlogPreview from "@/components/BlogPreview";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Profiles />
      <Services />
      <BlogPreview />
      <ContactForm />
    </>
  );
}
