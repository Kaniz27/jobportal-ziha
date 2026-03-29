import { Check, FileText, HandCoins, ShieldCheck } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "$199.00",
    icon: FileText,
    features: [
      "30 job posting",
      "3 featured job",
      "Job displayed for 15 days",
      "Premium Support 24/7",
    ],
    featured: false,
  },
  {
    name: "Standard",
    price: "$499.00",
    icon: HandCoins,
    features: [
      "40 job posting",
      "5 featured job",
      "Job displayed for 30 days",
      "Premium Support 24/7",
    ],
    featured: true,
  },
  {
    name: "Extended",
    price: "$799.00",
    icon: ShieldCheck,
    features: [
      "50 job posting",
      "10 featured job",
      "Job displayed for 60 days",
      "Premium Support 24/7",
    ],
    featured: false,
  },
];

export default function PricingSection() {
  return (
    <section className="w-full bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={[
                  "group relative flex min-h-[560px] flex-col rounded-2xl border p-8 transition-all duration-300",
                  "bg-card text-foreground shadow-sm",
                  plan.featured
                    ? "border-primary/20 bg-secondary/30"
                    : "border-border",
                ].join(" ")}
              >
                <div className="mb-6 text-center">
                  <h3 className="mb-3 text-[24px] font-semibold tracking-tight text-foreground">
                    {plan.name}
                  </h3>

                  <div className="mb-8 text-5xl font-extrabold leading-none text-primary">
                    {plan.price}
                  </div>

                  <div className="flex justify-center">
                    <div
                      className={[
                        "relative flex h-24 w-24 items-center justify-center rounded-full",
                        plan.featured
                          ? "bg-primary/10"
                          : "bg-secondary/40",
                      ].join(" ")}
                    >
                      <div className="absolute h-14 w-14 rounded-full bg-primary/10 blur-xl" />
                      <Icon className="relative z-10 h-12 w-12 text-primary" strokeWidth={1.8} />
                    </div>
                  </div>
                </div>

                <ul className="mt-2 space-y-5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                      <span className="text-[16px] text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-10">
                  <button
                    className={[
                      "w-full rounded-xl px-6 py-4 text-base font-semibold transition-all duration-300",
                      "focus:outline-none focus:ring-2 focus:ring-ring",
                      plan.featured
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "bg-secondary text-foreground hover:bg-secondary/80",
                    ].join(" ")}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}