import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { LearningJourney } from "@/components/LearningJourney";
import { AIShowcase } from "@/components/AIShowcase";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { Exploring } from "@/components/Exploring";
import { Vision } from "@/components/Vision";
import { Connect } from "@/components/Connect";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. About Section */}
      <About />

      {/* 3. Skills Matrix Section */}
      <Skills />

      {/* 4. Education & Academic Timeline */}
      <Education />

      {/* 5. 5-Stage Learning Journey */}
      <LearningJourney />

      {/* 6. Interactive AI Laboratory Showcase */}
      <AIShowcase />

      {/* 7. Things I'm Building (Projects) */}
      <Projects />

      {/* 8. Currently Building My Foundation (Achievements) */}
      <Achievements />

      {/* 9. Currently Exploring (6 Cards) */}
      <Exploring />

      {/* 10. What I Want To Build (Future Vision) */}
      <Vision />

      {/* 11. Social Connect Hub */}
      <Connect />

      {/* 12. Have an Idea? Let's Build It (Contact Form) */}
      <Contact />
    </div>
  );
}
