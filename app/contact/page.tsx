import { StandalonePage } from "@/components/apps/standalone-page";
import { ContactContent } from "@/components/apps/contact-content";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <StandalonePage>
      <ContactContent />
    </StandalonePage>
  );
}
