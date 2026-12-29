import Image from "next/image";

const focuses = [
  "Intelligent Systems",
  "Web Development",
  "Legal Tech",
  "Creative Direction",
];

export default function About() {
  return (
    <section id="about" className="px-6 py-24 md:py-32 bg-surface scroll-mt-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-14 items-start">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-background">
            <Image
              src="/photos/about me/DSC_9816 (1).JPG"
              alt="Portrait of Ahmad Abbas against a neutral background"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>

        <div className="md:col-span-7 md:pt-2 space-y-6 max-w-[40rem]">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.035em] leading-[1.05]">
            Logic, code, and{" "}
            <span className="text-muted font-light">visual storytelling.</span>
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            I&apos;m a final-year Information Technology student majoring in
            Intelligent Systems at Universiti Utara Malaysia. My passion lies
            at the intersection of logic and creativity, using technology to
            solve real human problems.
          </p>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            My final-year project, DLP Advisor, helps Malaysian homeowners
            through the Defect Liability Period with AI legal guidance and 3D
            defect mapping. Right now I&apos;m building a cited Q&amp;A system
            over UUM&apos;s circulars and forms, and CoPED PULSE, a
            lightweight learning platform.
          </p>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Beyond code, I specialize in documentary-style photography and
            content creation. Every frame teaches me composition, patience,
            and storytelling. Principles I bring back to product design.
          </p>

          <div className="pt-4">
            <h3 className="text-sm font-medium text-foreground mb-3">Core focus</h3>
            <ul className="flex flex-wrap gap-2">
              {focuses.map((f) => (
                <li
                  key={f}
                  className="px-3 py-1.5 rounded-full border border-border bg-background text-sm text-foreground"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
