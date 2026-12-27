import { CaseStudyFrame } from "@/components/case-study/case-study-frame";
import { GlassShell } from "@/components/os/glass-shell";
import { ProjectEnvironment } from "@/components/apps/project-environment";

export default function EldercarePage() {
  return (
    <GlassShell>
      <CaseStudyFrame themeId="eldercare">
        <ProjectEnvironment themeId="eldercare" />
      </CaseStudyFrame>
    </GlassShell>
  );
}
