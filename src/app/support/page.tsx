import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/Sections";
import { PageShell } from "@/components/Site";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/support", "Support", "Help with a Tolo delivery, a payment, riding with Tolo or Tolo Business.");

const routes = [
  { title: "Customers", text: "Questions about a delivery, a payment or your wallet. Keep your delivery code ready.", href: "/customer", cta: "Sending with Tolo" },
  { title: "Riders", text: "Help with signing up, going online, payouts or a job in progress.", href: "/rider", cta: "Riding with Tolo" },
  { title: "Businesses", text: "Regular deliveries for a shop, restaurant or office, and a demo of Tolo Business.", href: "/business", cta: "Tolo Business" },
];

export default function SupportPage() {
  return (
    <PageShell>
      <PageHero badge="Support" title="Help with Tolo" text="Tell us who you are and we will point you to the right place." />
      <section className="mx-auto max-w-7xl px-6 pb-24 sm:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {routes.map((r) => (
            <Link key={r.title} href={r.href} className="group rounded-[24px] bg-raised p-8 ring-1 ring-line transition-shadow duration-150 hover:ring-line-strong">
              <h2 className="text-xl font-semibold text-ink">{r.title}</h2>
              <p className="mt-3 text-[15px] leading-7 text-ink-2">{r.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                {r.cta} <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
