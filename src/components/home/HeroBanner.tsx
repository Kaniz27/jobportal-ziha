import { ChevronDown, CloudUpload, MapPin, Search } from "lucide-react";

const avatars = [
  "https://api.dicebear.com/7.x/adventurer/svg?seed=avatar-1",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=avatar-2",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=avatar-3",
  "https://api.dicebear.com/7.x/adventurer/svg?seed=avatar-4",
];

const popularSearches = [
  "Designer",
  "Developer",
  "Web",
  "IOS",
  "PHP",
  "Senior",
  "Engineer",
];

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative min-h-[760px] w-full overflow-hidden bg-[linear-gradient(135deg,#e97a1f_0%,#d86a1a_18%,#6a53cf_52%,#4450cf_100%)]">
        {/* diagonal soft overlays */}
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="absolute left-[-3%] top-[-8%] h-[420px] w-[220px] rotate-[40deg] rounded-[999px] bg-white" />
          <div className="absolute left-[18%] top-[-12%] h-[520px] w-[220px] rotate-[40deg] rounded-[999px] bg-white" />
        </div>

        {/* left ring */}
        <div className="absolute left-[6.5%] top-[20%] hidden h-[74px] w-[74px] rounded-full border-[10px] border-white/10 border-t-white/20 md:block" />

        {/* dotted pattern */}
        <div className="absolute right-[10%] top-[7%] hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18)_1.5px,transparent_1.5px)] [background-size:12px_12px] lg:block" />

        {/* hexagon */}
        <div className="absolute bottom-[23%] left-[33.5%] hidden h-16 w-16 rotate-[30deg] bg-white/8 [clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)] md:block" />
        <div className="absolute bottom-[25%] left-[34.6%] hidden h-10 w-10 rotate-[30deg] bg-white/12 [clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)] md:block" />

        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 pb-28 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-14">
          {/* LEFT SIDE */}
          <div className="flex max-w-[630px] flex-col justify-center lg:pl-6 xl:pl-10">
            <h1 className="max-w-[560px] text-[40px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[52px] lg:text-[58px]">
              There Are 93,178 Postings Here For you!
            </h1>

            <p className="mt-5 text-sm font-medium text-white/85">
              Find Jobs, Employment &amp; Career Opportunities
            </p>

            <div className="mt-8 max-w-[720px] rounded-xl bg-white p-3 shadow-[0_18px_45px_rgba(0,0,0,0.14)]">
              <div className="grid grid-cols-1 gap-2 lg:grid-cols-[1.15fr_1fr_165px]">
                <div className="flex items-center gap-3 rounded-lg px-4 py-4">
                  <Search className="h-5 w-5 shrink-0 text-[#7b7b7b]" />
                  <input
                    type="text"
                    placeholder="Job title, keywords..."
                    className="w-full bg-transparent text-sm text-[#1f1f1f] outline-none placeholder:text-[#8b8b8b]"
                  />
                </div>

                <div className="flex items-center gap-3 rounded-lg border-l border-[#ececec] px-4 py-4">
                  <MapPin className="h-5 w-5 shrink-0 text-[#7b7b7b]" />
                  <input
                    type="text"
                    placeholder="Job title, keywo..."
                    className="w-full bg-transparent text-sm text-[#1f1f1f] outline-none placeholder:text-[#8b8b8b]"
                  />
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#8b8b8b]" />
                </div>

                <button className="rounded-lg bg-[#1f2568] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#182055]">
                  Find Jobs
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/90">
              <span className="font-semibold">Popular Searches :</span>
              {popularSearches.map((item, index) => (
                <span key={item} className="text-white/82">
                  {item}
                  {index !== popularSearches.length - 1 ? "," : ""}
                </span>
              ))}
            </div>

            <div className="mt-20 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-white">
                  10k+ Candidates
                </span>

                <div className="flex items-center">
                  {avatars.map((avatar, index) => (
                    <div
                      key={index}
                      className={`relative ${index !== 0 ? "-ml-3" : ""}`}
                    >
                      <img
                        src={avatar}
                        alt={`Avatar ${index + 1}`}
                        className="h-11 w-11 rounded-full border-2 border-white bg-white object-cover"
                      />
                    </div>
                  ))}

                  <div className="-ml-3 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-white text-sm font-bold text-[#333] shadow-sm">
                    +
                  </div>
                </div>
              </div>

              <button className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-85">
                <CloudUpload className="h-4 w-4" />
                Upload Your CV
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative min-h-[620px] lg:min-h-[680px]">
  {/* floating badges */}
  <div className="absolute left-[10%] top-[6%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[18px] font-bold text-[#ff7a1a] shadow">
    S
  </div>

  <div className="absolute right-[18%] top-[0%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[18px] font-bold text-black shadow">
    Be
  </div>

  <div className="absolute left-[2%] top-[31%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[22px] font-bold italic text-pink-500 shadow">
    in
  </div>

  <div className="absolute right-[0%] top-[30%] z-20 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow">
    <span className="text-[30px] font-black text-[#ff6a00]">F</span>
  </div>

  <div className="absolute left-[8%] bottom-[28%] z-20 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[38px] font-black text-black shadow">
    a
  </div>

  <div className="absolute right-[15%] bottom-[38%] z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[18px] font-bold text-sky-500 shadow">
    t
  </div>

  <div className="absolute right-[13%] bottom-[15%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[22px] font-bold text-sky-700 shadow">
    W
  </div>

 
  {/* IMAGE RIGHT CENTER */}
<div className="absolute bottom-[-40px] right-[6%] z-10">
  <img
    src="/images/remove1.png"
    alt="Professional person"
    className="pointer-events-none h-[520px] md:h-[600px] lg:h-[680px] xl:h-[760px] w-auto object-contain"
  />
</div>
</div>
        </div>

        {/* bottom shapes */}
        <div className="absolute bottom-0 left-0 h-[145px] w-[280px] rounded-tr-[220px] bg-[#f0d487]" />
        <div className="absolute bottom-0 right-0 h-[120px] w-[260px] rounded-tl-[220px] bg-[#b9e4f6]" />
        <div className="absolute bottom-[-88px] left-[-3%] right-[-3%] h-[182px] rounded-t-[50%] bg-background" />
      </div>
    </section>
  );
}