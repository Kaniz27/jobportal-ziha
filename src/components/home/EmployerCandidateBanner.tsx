import Image from "next/image";

export default function EmployerCandidateBanner() {
  return (
    <section className="w-full bg-background py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Employers Card */}
        <div className="relative overflow-hidden rounded-2xl bg-primary min-h-[270px]">
          {/* top right soft shape */}
          <div className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-sky-200/90" />

          {/* bottom left shape */}
          <div className="absolute -bottom-16 left-0 h-24 w-56 rounded-t-full bg-yellow-200/95" />

          <div className="relative z-10 flex h-full flex-col justify-center px-8 py-10 md:max-w-[58%]">
            <h3 className="mb-4 text-4xl font-extrabold tracking-tight text-primary-foreground">
              Employers
            </h3>

            <p className="mb-8 max-w-sm text-base leading-8 text-primary-foreground/85">
              Sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt. Labore et dolore nostrud exercitation.
            </p>

            <button className="h-14 w-[230px] rounded-xl bg-card text-base font-semibold text-foreground shadow-sm transition hover:opacity-95">
              Register Account
            </button>
          </div>

          <div className="pointer-events-none absolute bottom-0 right-6 z-10">
            <Image
              src="/images/employ.webp"
              alt="Employer"
              width={290}
              height={320}
              className="h-[250px] w-auto object-contain lg:h-[290px]"
              priority
            />
          </div>
        </div>

        {/* Candidate Card */}
        <div className="relative overflow-hidden rounded-2xl bg-secondary min-h-[270px]">
          {/* bottom right dark wedge */}
          <div className="absolute -bottom-10 right-0 h-40 w-44 rotate-45 bg-primary" />

          <div className="relative z-10 flex h-full flex-col justify-center px-8 py-10 md:max-w-[58%]">
            <h3 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground">
              Candidate
            </h3>

            <p className="mb-8 max-w-sm text-base leading-8 text-foreground/60">
              Sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt. Labore et dolore nostrud exercitation.
            </p>

            <button className="h-14 w-[230px] rounded-xl bg-card text-base font-semibold text-primary shadow-sm transition hover:opacity-95">
              Register Account
            </button>
          </div>

          <div className="pointer-events-none absolute bottom-0 right-5 z-10">
            <Image
              src="/images/remove.png"
              alt="Candidate"
              width={300}
              height={320}
              className="h-[255px] w-auto object-contain lg:h-[295px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}