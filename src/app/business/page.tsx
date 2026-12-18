import { FeatureList, PageCta, PageHero } from "@/components/Sections";
import { PageShell } from "@/components/Site";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/business", "Delivery for businesses in Addis", "Send to your customers across Addis Ababa every day, with several drop-offs per trip, live tracking and a code for every handover.");

export default function BusinessPage() {
  return (
    <PageShell>
      <PageHero badge="Tolo Business" title="Deliveries for your shop, restaurant or office" text="Send to your customers across Addis every day, with the same live tracking and delivery codes as every Tolo delivery." />
      <FeatureList
        items={[
          { title: "Every order on the map", text: "See where each delivery is, live, from pickup at your door to drop-off at theirs." },
          { title: "Many customers, one trip", text: "Put up to 6 drop-offs in one order. Each customer gets a link to follow their package and a code to receive it." },
          { title: "A record of every trip", text: "Each delivery keeps its timeline and cost, so questions get answered quickly." },
        ]}
      />
      <PageCta />
    </PageShell>
  );
}
