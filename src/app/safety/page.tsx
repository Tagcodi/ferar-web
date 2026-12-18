import { FeatureList, PageCta, PageHero } from "@/components/Sections";
import { PageShell } from "@/components/Site";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/safety", "Safety on every delivery", "How Tolo keeps deliveries safe: verified riders, live tracking, a code for every handover and a timeline for every trip.");

export default function SafetyPage() {
  return (
    <PageShell>
      <PageHero badge="Safety" title="Handed to the right person, every time" text="Every Tolo delivery is tracked, coded and recorded, so senders, receivers and riders all know what is happening." />
      <FeatureList
        items={[
          { title: "A code for every handover", text: "The rider hands over only when the person at the door gives the delivery code." },
          { title: "Verified riders", text: "Riders are checked before their first delivery, and every trip is rated." },
          { title: "A timeline for every trip", text: "Each delivery keeps its own history, so Support can see exactly what happened if something goes wrong." },
        ]}
      />
      <PageCta />
    </PageShell>
  );
}
