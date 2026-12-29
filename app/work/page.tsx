import { StandalonePage } from "@/components/apps/standalone-page";
import { WorkContent } from "@/components/apps/work-content";

export const metadata = { title: "Case studies" };

export default function WorkPage() {
  return (
    <StandalonePage wide>
      <WorkContent />
    </StandalonePage>
  );
}
