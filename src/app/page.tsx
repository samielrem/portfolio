import { PageTransition } from "@/components/motion/page-transition";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Resume } from "@/components/sections/resume";

export default function Home() {
  return (
    <PageTransition>
      <main id="main">
        <Hero />
        <About />
        <Resume />
      </main>
    </PageTransition>
  );
}
