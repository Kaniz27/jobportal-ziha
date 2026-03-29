import Image from "next/image";
import { Apple, Play } from "lucide-react";

export default function AppDownloadSection() {
  return (
    <section className="w-full bg-background py-10 md:py-14">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        <div
          className="relative overflow-hidden rounded-[28px] px-6 py-8 md:px-10 md:py-10 lg:px-14 lg:py-12"
          style={{
            background:
              "linear-gradient(135deg, var(--primary), color-mix(in oklab, var(--primary) 70%, white))",
          }}
        >
          {/* shapes */}
          <div className="absolute -right-[42px] -top-[38px] h-[118px] w-[118px] rounded-full bg-secondary opacity-90" />

          <div className="absolute right-[56px] top-[18px] hidden h-[280px] w-[280px] rounded-full bg-[radial-gradient(rgba(255,255,255,0.18)_1.15px,transparent_1.15px)] [background-size:8px_8px] opacity-80 lg:block" />

          <div className="absolute left-[28px] top-[42px] h-[42px] w-[42px] rounded-full border-[10px] border-white/20" />
          <div className="absolute left-[28px] top-[42px] h-[42px] w-[42px] rounded-full border border-white/20" />

          <div className="absolute -bottom-[96px] left-[60px] h-[150px] w-[300px] rounded-t-full bg-secondary/80" />

          {/* content */}
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            {/* left */}
            <div className="max-w-[430px] text-primary-foreground">
              <h2 className="text-[36px] font-extrabold md:text-[44px] lg:text-[48px]">
                Download the App
              </h2>

              <p className="mt-6 max-w-[270px] text-[15px] leading-[2] text-primary-foreground/90">
                New features. New appearance. No risk and credit card required.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {/* Apple */}
                <button className="flex h-[50px] min-w-[160px] items-center gap-3 rounded-[10px] bg-card px-4 text-left text-foreground shadow-md transition hover:scale-[1.02]">
                  <Apple className="h-[20px] w-[20px] fill-current" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      Download on the
                    </p>
                    <p className="text-[14px] font-semibold">Apple Store</p>
                  </div>
                </button>

                {/* Play */}
                <button className="flex h-[50px] min-w-[150px] items-center gap-3 rounded-[10px] bg-card px-4 text-left text-foreground shadow-md transition hover:scale-[1.02]">
                  <Play className="h-[18px] w-[18px] fill-current" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      Get it on
                    </p>
                    <p className="text-[14px] font-semibold">Google Play</p>
                  </div>
                </button>
              </div>
            </div>

            {/* right image */}
            <div className="relative flex min-h-[260px] items-center justify-center lg:min-h-[330px]">
              <div className="relative z-20 flex w-full items-center justify-center px-6 py-2 lg:justify-end lg:pr-10">
                <Image
                  src="/images/h136.png"
                  alt="Mobile app"
                  width={380}
                  height={380}
                  priority
                  className="h-auto w-[240px] object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.28)] sm:w-[280px] md:w-[320px] lg:w-[350px]"
                />
              </div>

              <div className="absolute bottom-[10px] left-1/2 h-[24px] w-[200px] -translate-x-1/2 rounded-full bg-black/20 blur-xl lg:left-auto lg:right-[90px] lg:translate-x-0 lg:w-[260px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}