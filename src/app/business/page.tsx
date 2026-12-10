import { FeatureList, PageCta, PageHero } from "@/components/Sections";
import { PageShell } from "@/components/Site";

export default function BusinessPage() {
  return (
    <PageShell>
      <PageHero badge="Tolo Business" title="Deliveries for your shop, restaurant or office" text="Send to your customers across Addis every day, with the same live tracking and delivery codes as every Tolo delivery." />
      <FeatureList
        items={[
          { title: "Every order on the map", text: "See where each delivery is, live, from pickup at your door to drop-off at theirs." },
          { title: "Checked riders", text: "Tolo riders are verified before they ride, and every delivery is rated." },
          { title: "A record of every trip", text: "Each delivery keeps its timeline and cost, so questions get answered quickly." },
        ]}
      />
      <PageCta />
    </PageShell>
  );
}
