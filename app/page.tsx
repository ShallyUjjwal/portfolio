import { OSShell } from "@/components/os/os-shell";
import { WorkContent } from "@/components/apps/work-content";
import { SkillsContent } from "@/components/apps/skills-content";
import { SideProjectsContent } from "@/components/apps/side-projects-content";
import { AboutContent } from "@/components/apps/about-content";
import { ResumeContent } from "@/components/apps/resume-content";
import { ContactContent } from "@/components/apps/contact-content";
import { SettingsContent } from "@/components/apps/settings-content";

export default function HomePage() {
  return (
    <OSShell
      appContent={{
        work: <WorkContent />,
        skills: <SkillsContent />,
        "side-projects": <SideProjectsContent />,
        about: <AboutContent />,
        resume: <ResumeContent />,
        contact: <ContactContent />,
        settings: <SettingsContent />,
        // Case studies never render as OS windows — launching routes straight
        // to /projects/<id> (full-viewport CaseStudyFrame). The placeholder
        // nodes keep the Record type exhaustive.
        "project-niva": null,
        "project-eldercare": null,
        "project-souly": null,
      }}
    />
  );
}
