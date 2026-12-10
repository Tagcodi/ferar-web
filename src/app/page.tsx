import { Download, Hero, HowItWorks, Sendables } from "@/components/Sections";
import { PageShell } from "@/components/Site";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Sendables />
      <HowItWorks />
      <Download />
    </PageShell>
  );
}
