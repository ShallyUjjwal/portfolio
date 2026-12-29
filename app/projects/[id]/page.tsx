import { notFound } from "next/navigation";
import { ProjectEnvironment } from "@/components/apps/project-environment";
import { CaseStudyFrame } from "@/components/case-study/case-study-frame";
import { GlassShell } from "@/components/os/glass-shell";
import { CASE_STUDIES } from "@/lib/case-studies";
import { ANALYSIS_IDS, type AnalysisId } from "@/lib/case-content/analysis";

export const dynamicParams = false;

export function generateStaticParams() {
  return ANALYSIS_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const study = CASE_STUDIES.find((c) => c.id === id);
  return study ? { title: study.title, description: study.summary } : {};
}

export default async function AnalysisCasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!ANALYSIS_IDS.includes(id as AnalysisId)) notFound();

  return (
    <GlassShell>
      <CaseStudyFrame themeId={id as AnalysisId}>
        <ProjectEnvironment themeId={id as AnalysisId} />
      </CaseStudyFrame>
    </GlassShell>
  );
}
