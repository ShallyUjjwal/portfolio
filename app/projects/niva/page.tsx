import { CaseStudyFrame } from "@/components/case-study/case-study-frame";
import { GlassShell } from "@/components/os/glass-shell";
import { ProjectEnvironment } from "@/components/apps/project-environment";

export const metadata = { title: "NIVA case study" };

export default function NivaPage() {
  return (
    <GlassShell>
      <CaseStudyFrame themeId="niva">
        <ProjectEnvironment themeId="niva" />
      </CaseStudyFrame>
    </GlassShell>
  );
}
