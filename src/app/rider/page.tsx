import { FeatureList, PageCta, PageHero } from "@/components/Sections";
import { PageShell } from "@/components/Site";

export default function RiderPage() {
  return (
    <PageShell>
      <PageHero badge="Tolo Rider" title="Earn by delivering across Addis, on your own hours" text="Go online when you want to work, take the jobs that suit you, and see what you have earned as you go." />
      <FeatureList
        items={[
          { title: "Your hours", text: "Go online when you are ready to ride and offline when you are done. Your location is shared only while you work." },
          { title: "Know before you accept", text: "Every job shows pickup, drop-off and your payout before you say yes." },
          { title: "Earnings in view", text: "Follow completed deliveries, your balance and payouts right in the Tolo Rider app." },
        ]}
      />
      <PageCta />
    </PageShell>
  );
}
