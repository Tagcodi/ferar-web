import { AreaMarquee, Download, FaqSection, Hero, HowItWorks, NewInTolo, SafetyBand, Sendables, WaysIn } from "@/components/Sections";
import { PageShell } from "@/components/Site";
import { TrackingStory } from "@/components/Tracking";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <AreaMarquee />
      <Sendables />
      <TrackingStory fallback={<HowItWorks />} />
      <NewInTolo />
      <SafetyBand />
      <WaysIn />
      <FaqSection />
      <Download />
    </PageShell>
  );
}
