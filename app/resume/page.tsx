import { StandalonePage } from "@/components/apps/standalone-page";
import { ResumeContent } from "@/components/apps/resume-content";

export const metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <StandalonePage>
      <ResumeContent />
    </StandalonePage>
  );
}
