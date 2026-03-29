import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Trusted & Quality Job",
  "International Job",
  "No Extra Charge",
  "Top Companies",
];

const steps = [
  {
    id: "01",
    title: "Register\nYour Account",
    description:
      "You need to create an account to find the best and preferred job.",
    iconImage: "/images/icon1.webp",
    cardClass: "from-sky-400 to-sky-300",
  },
  {
    id: "02",
    title: "Search\nYour Job",
    description:
      "You need to create an account to find the best and preferred job.",
    iconImage: "/images/icon2.webp",
    cardClass: "from-amber-400 to-yellow-300",
  },
  {
    id: "03",
    title: "Apply\nFor Dream Job",
    description:
      "You need to create an account to find the best and preferred job.",
    iconImage: "/images/icon3.webp",
    cardClass: "from-fuchsia-400 to-purple-300",
  },
  {
    id: "04",
    title: "Upload\nYour Resume",
    description:
      "You need to create an account to find the best and preferred job.",
    iconImage: "/images/icon4.webp",
    cardClass: "from-emerald-400 to-teal-300",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="w-full bg-[#f8f4f2] py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="grid items-start gap-14 lg:grid-cols-[0.84fr_1.16fr] lg:gap-16">
          {/* Left Content */}
          <div className="max-w-[360px] pt-2 lg:pt-10 lg:pl-10">
            <p className="mb-4 text-[15px] font-semibold text-primary">
              How It Works
            </p>

            <h2 className="text-[40px] font-extrabold leading-[1.12] tracking-[-0.02em] text-foreground md:text-[48px]">
              Follow our
              <br />
              steps we will
              <br />
              help you.
            </h2>

            <div className="mt-10 space-y-4">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 shrink-0 fill-[#2d6cdf] text-white" />
                  <span className="text-[15px] font-semibold text-foreground/75">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Cards */}
          <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-14 sm:gap-y-12">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              const isBottomRow = index >= 2;

              return (
                <div
                  key={step.id}
                  className={[
                    "relative",
                    isBottomRow ? "sm:-mt-2" : "sm:mt-0",
                    isLeft ? "sm:pr-6" : "sm:pl-6 sm:pt-6",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "relative min-h-[150px] rounded-[12px] bg-gradient-to-br px-7 pb-6 pt-7 text-white",
                      "shadow-[0_18px_40px_rgba(0,0,0,0.10)]",
                      step.cardClass,
                    ].join(" ")}
                  >
                    {/* number */}
                    <span className="absolute right-4 top-2 text-[56px] font-extrabold leading-none text-white/22">
                      {step.id}
                    </span>

                    {/* icon box */}
                    <div className="absolute -left-10 top-6 flex h-[72px] w-[72px] items-center justify-center rounded-[10px] bg-white shadow-[0_14px_30px_rgba(0,0,0,0.12)]">
                      <Image
                        src={step.iconImage}
                        alt={step.title.replace("\n", " ")}
                        width={42}
                        height={42}
                        className="h-[42px] w-[42px] object-contain"
                      />
                    </div>

                    {/* text */}
                    <div className="pl-5">
                      <h3 className="whitespace-pre-line text-[22px] font-extrabold leading-[1.2] text-white">
                        {step.title}
                      </h3>

                      <p className="mt-3 max-w-[185px] text-[14px] leading-[1.8] text-white/92">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}