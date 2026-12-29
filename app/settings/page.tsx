import { StandalonePage } from "@/components/apps/standalone-page";
import { SettingsContent } from "@/components/apps/settings-content";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <StandalonePage>
      <SettingsContent />
    </StandalonePage>
  );
}
