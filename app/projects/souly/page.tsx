import { CaseStudyFrame } from "@/components/case-study/case-study-frame";
import { GlassShell } from "@/components/os/glass-shell";
import { ProjectEnvironment } from "@/components/apps/project-environment";

export default function SoulyPage() {
  return (
    <GlassShell>
      <CaseStudyFrame themeId="souly">
        <ProjectEnvironment themeId="souly" />
      </CaseStudyFrame>
    </GlassShell>
  );
}
