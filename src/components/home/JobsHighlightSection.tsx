import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";

const offerCards = [
  {
    count: "130",
    title: "job offers",
    subtitle: "in Business Development",
  },
  {
    count: "480",
    title: "job offers",
    subtitle: "in Marketing & Communication",
  },
  {
    count: "312",
    title: "job offers",
    subtitle: "in Human Resources",
  },
];

const benefits = [
  "Bring to the table win-win survival",
  "Capitalize on low hanging fruit to identify",
  "But I must explain to you how all this",
];

export default function JobsHighlightSection() {
  return (
    <section className="w-full bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Left Visual */}
          <div className="relative mx-auto w-full max-w-[560px]">
            {/* back soft block */}
            <div className="absolute bottom-[-56px] left-[68px] z-0 h-[335px] w-[298px] rounded-[28px] bg-secondary/55 md:h-[400px] md:w-[338px]" />

            {/* main image box */}
            <div className="relative z-10 h-[360px] w-[300px] overflow-hidden rounded-[28px] bg-secondary md:h-[400px] md:w-[360px]">
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 to-secondary/15" />

              <Image
                src="/images/moderngirl.webp"
                alt="Job seeker"
                fill
                priority
                className="relative z-10 object-cover object-center"
                sizes="(max-width: 768px) 300px, 360px"
              />
            </div>

            {/* floating cards */}
            <div className="absolute right-[6px] top-[122px] z-20 flex w-[175px] flex-col gap-3 md:right-[-18px] md:top-[124px] md:w-[210px]">
              {offerCards.map((card) => (
                <div
                  key={card.count}
                  className="rounded-[20px] bg-card px-5 py-4 shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[18px] font-extrabold leading-none text-foreground md:text-[20px]">
                      {card.count}
                    </span>
                    <span className="text-[13px] font-semibold text-foreground md:text-[14px]">
                      {card.title}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-5 text-muted-foreground md:text-[12px]">
                    {card.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="max-w-[640px]">
            <h2 className="max-w-[620px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[42px] lg:text-[48px]">
              Millions of jobs. Find the one that suits you.
            </h2>

            <p className="mt-5 max-w-[610px] text-[15px] leading-7 text-muted-foreground md:mt-6">
              Search all the open positions on the web. Get your own personalized
              salary estimate. Read reviews on over 600,000 companies worldwide.
            </p>

            <div className="mt-8 space-y-4 md:mt-10">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <Check
                    className="mt-[4px] h-[18px] w-[18px] shrink-0 text-foreground"
                    strokeWidth={2.2}
                  />
                  <p className="text-[15px] leading-7 text-foreground">{item}</p>
                </div>
              ))}
            </div>

            <button className="mt-8 inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-primary px-7 text-[15px] font-semibold text-primary-foreground shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition duration-200 hover:opacity-90 md:mt-10">
              Get Started Now
              <ArrowRight className="h-[16px] w-[16px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}