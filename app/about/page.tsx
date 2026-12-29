import { StandalonePage } from "@/components/apps/standalone-page";
import { AboutContent } from "@/components/apps/about-content";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <StandalonePage>
      <AboutContent />
    </StandalonePage>
  );
}
