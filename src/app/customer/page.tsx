import { FeatureList, PageCta, PageHero } from "@/components/Sections";
import { PageShell } from "@/components/Site";

export default function CustomerPage() {
  return (
    <PageShell>
      <PageHero badge="Send with Tolo" title="Send anything across Addis and watch it arrive" text="Set pickup and drop-off, see the price, and a Tolo rider is on the way. You follow every street until it reaches the door." />
      <FeatureList
        items={[
          { title: "The price first", text: "The fare in birr is on screen before you book, so you know exactly what you pay." },
          { title: "Live to the door", text: "Your rider moves on the map in real time, with an arrival time that updates as they ride." },
          { title: "Handed over with a code", text: "Every delivery has its own code, so it ends up with the right person. Pay from your Tolo wallet." },
        ]}
      />
      <PageCta />
    </PageShell>
  );
}
