import { Check, Sparkles } from "lucide-react";
import { SUBSCRIPTION_PLANS } from "@/lib/constants";
import { Card, SectionHeading, Badge, buttonClasses } from "@/components/ui";
import { CheckoutButton } from "@/components/checkout-button";

export const metadata = { title: "Pricing & Plans" };

const FAQS = [
  {
    q: "Can I cancel anytime?",
    a: "Yes. Subscriptions are month-to-month and can be cancelled with one click — no questions asked.",
  },
  {
    q: "Do employers get a free trial?",
    a: "Every employer can post their first job for free. Recruiter Pro unlocks bulk posting, featured listings, and analytics.",
  },
  {
    q: "Is there a discount for annual billing?",
    a: "Yes — switch any plan to annual billing and save two months free compared to monthly.",
  },
  {
    q: "How do payments work in this demo?",
    a: "This is a demo environment, so checkout is simulated. No real card is charged and premium features unlock instantly.",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <Badge className="mx-auto mb-4">
          <Sparkles className="h-3.5 w-3.5" /> Simple, transparent pricing
        </Badge>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Plans for every career stage
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          Start free, upgrade when you're ready. Cancel anytime.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-3">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <Card
            key={plan.id}
            className={`relative flex flex-col p-7 ${
              plan.highlighted ? "border-brand-500 ring-2 ring-brand-500/40 lg:-mt-4 lg:mb-4" : ""
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-600 to-purple-600 px-4 py-1 text-xs font-bold text-white shadow-lg">
                Most Popular
              </div>
            )}
            <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">{plan.audience}</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">${plan.price}</span>
              <span className="text-sm text-slate-500">{plan.period}</span>
            </div>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CheckoutButton
                planId={plan.id}
                price={plan.price}
                audience={plan.audience}
                label={plan.cta}
              />
            </div>
          </Card>
        ))}
      </div>

      <section className="mx-auto mt-20 max-w-3xl">
        <SectionHeading title="Frequently asked questions" />
        <div className="space-y-4">
          {FAQS.map((f) => (
            <Card key={f.q} className="p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white">{f.q}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.a}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Need a custom enterprise plan?</h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          For high-volume hiring and dedicated support, talk to our sales team.
        </p>
        <a href="mailto:sales@careerconnect.example" className={buttonClasses("outline", "mt-5")}>
          Contact Sales
        </a>
      </div>
    </div>
  );
}
