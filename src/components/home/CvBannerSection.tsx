import Image from "next/image";
import { Mail, Upload, Plus } from "lucide-react";

export default function CvBannerSection() {
  return (
    <section className="w-full bg-background py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left */}
        <div className="relative mx-auto w-full max-w-[560px]">
          {/* Main Image */}
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/h134.jpg"
              alt="CV Banner"
              width={560}
              height={560}
              className="w-full rounded-2xl object-cover"
              priority
            />
          </div>

          {/* Work Inquiry */}
          <div className="absolute left-[-18px] top-[165px] z-20 flex items-center gap-4 rounded-xl bg-card px-5 py-4 shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">
                Work Inquiry From
              </p>
              <p className="text-sm font-semibold text-foreground">
                Ali Tufan
              </p>
            </div>
          </div>

          {/* Candidates */}
          <div className="absolute right-[-32px] top-[28px] z-20 rounded-xl bg-card px-6 py-5 shadow-lg">
            <p className="mb-4 text-center text-sm font-semibold text-foreground">
              10k+ Candidates
            </p>

            <div className="flex items-center">
              <div className="flex -space-x-4">
                <Image
                  src="/images/44.jpg"
                  alt="avatar"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
                <Image
                  src="/images/75.jpg"
                  alt="avatar"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
                <Image
                  src="/images/32.jpg"
                  alt="avatar"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
                <Image
                  src="/images/68.jpg"
                  alt="avatar"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
              </div>

              <div className="ml-3 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground">
                <Plus className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Upload */}
          <div className="absolute bottom-[-42px] left-[98px] z-20 flex items-center gap-4 rounded-xl bg-card px-5 py-4 shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
              <Upload className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">
                Upload Your CV
              </p>
              <p className="text-xs text-muted-foreground">
                It only takes a few seconds
              </p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="max-w-[520px] pt-8 lg:pt-0">
          <h2 className="text-4xl font-extrabold leading-[1.25] text-foreground sm:text-5xl">
            Professional CV is your ticket to the dream job
          </h2>

          <p className="mt-8 text-base leading-8 text-muted-foreground">
            To start searching for jobs, you can attend job fairs online or in
            person, use job boards and career websites or reach out directly to
            recruiters in a targeted company to broaden your network.
          </p>

          <button className="mt-10 inline-flex h-14 items-center justify-center rounded-xl bg-primary px-10 text-base font-semibold text-primary-foreground transition hover:opacity-90">
            Post Resume
          </button>
        </div>
      </div>
    </section>
  );
}