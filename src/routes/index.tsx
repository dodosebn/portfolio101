import { createFileRoute } from "@tanstack/react-router";
import QuickAnimaB4Pj from "@/components/quickAnimationb4Pj";
import Hero from "@/components/hero";
import ContactMe from "@/HireMe/contactMe";
import { Projects } from "./-projects";
import ServiceMain from "#/services/serviceMain";
export const Route = createFileRoute("/")({ component: App });
function App() {
  return (
    <main className="wrap">
      <Hero />
      <QuickAnimaB4Pj />
      <Projects />
      <ServiceMain />
      <ContactMe />
    </main>
  );
}
