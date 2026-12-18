import { FeatureList, PageCta, PageHero } from "@/components/Sections";
import { PageShell } from "@/components/Site";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/customer", "Send anything across Addis", "Book a delivery in Addis Ababa: see the price first, add up to 6 drop-offs, pay cash or from your wallet, and follow your rider live to the door.");

export default function CustomerPage() {
  return (
    <PageShell>
      <PageHero badge="Send with Tolo" title="Send anything across Addis and watch it arrive" text="Set pickup and drop-off, see the price, and a Tolo rider is on the way. You follow every street until it reaches the door." />
      <FeatureList
        items={[
          { title: "The price first", text: "The fare in birr is on screen before you book, by road distance and package size, with every extra stop priced too." },
          { title: "Live to the door", text: "Your rider moves on the map in real time, with an arrival time that updates as they ride." },
          { title: "Up to 6 drop-offs", text: "Send to several people on one trip. Each receiver gets an SMS link to follow the rider and their own code. Pay cash or from your wallet." },
        ]}
      />
      <PageCta />
    </PageShell>
  );
}
