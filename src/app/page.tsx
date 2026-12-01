import type { Metadata } from "next";
import Image from "next/image";
import { Disclaimer } from "@/components/Disclaimer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "In-Home Personal Trainer Atlanta | Time Strong Health",
  description:
    "In-home fitness for older adults in Atlanta, including Parkinson's fitness. Private-pay, one-on-one sessions in the client's home across Buckhead, Midtown, Sandy Springs, and Woodstock.",
  path: "/",
  absoluteTitle: true,
});

const programs = [
  {
    title: "Balance & Fall-Risk Reduction",
    description:
      "Practical, progressive strategies aimed at improving stability and supporting fall-risk reduction.",
    image: "/images/walk-couple.jpg",
    alt: "An older couple walking hand in hand along a sunny park path",
    width: 1400,
    height: 2100,
  },
  {
    title: "Caregiver Education",
    description:
      "Practical coaching for partners and family members — available in-home or online.",
    image: "/images/caregiver-warmth.jpg",
    alt: "A caregiver and older adult sharing a warm outdoor moment of support",
    width: 1400,
    height: 933,
  },
  {
    title: "In-Home Functional Fitness",
    description:
      "One-on-one sessions in your home focused on daily-living movements.",
    image: "/images/fitness-home.jpg",
    alt: "An older adult stretching on a yoga mat in a bright living room",
    width: 1600,
    height: 2400,
  },
  {
    title: "Strength & Mobility Programming",
    description:
      "Progressive plans that adapt to your goals and abilities.",
    image: "/images/mobility-stretch.jpg",
    alt: "An older adult performing a seated stretch on a mat at home",
    width: 1400,
    height: 933,
  },
];

const forIndividuals = [
  "Fitness training tailored to your goals and what you need for daily life",
  "Balance and fall-risk reduction strategies you can apply every day",
  "A consistent fitness partner who understands how movement challenges progress",
  "Programs that adapt as your needs change over time",
];

const forCaregivers = [
  "Practical strategies for supporting movement and daily activity safely",
  "Strategies to protect your own body while supporting your loved one",
  "Education and confidence-building so you feel prepared, not overwhelmed",
];

const focusPoints = [
  "Moving with confidence",
  "Staying strong",
  "Supporting fall-risk reduction",
  "Comfort of your own home",
] as const;

function FocusCard({ className }: { className: string }) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-dark">
        What we focus on
      </p>
      <ul className="mt-2 grid gap-1 text-base text-foreground sm:grid-cols-2">
        {focusPoints.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border hero-wash">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:items-center">
          <div className="relative z-10">
            <p className="animate-fade-up mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand-dark">
              In-home personal trainer · Atlanta
            </p>
            <h1 className="animate-fade-up-delay-1 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
              In-home fitness for older adults in Atlanta
            </h1>
            <p className="animate-fade-up-delay-1 mt-4 max-w-3xl font-serif text-2xl leading-snug text-foreground sm:text-3xl">
              {siteConfig.tagline.split(/\b(Health|Strong|Time)\b/g).map((part, index) =>
                index % 2 === 1 ? (
                  <span key={index} className="text-brand">{part}</span>
                ) : part,
              )}
            </p>
            <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-xl text-muted">
              Parkinson&apos;s fitness for active adults living with
              Parkinson&apos;s Disease and other neurological movement
              challenges, and the people who care for them. Serving{" "}
              {siteConfig.serviceArea}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={siteConfig.phoneHref}>
                Call {siteConfig.phone}
              </Button>
              <Button href="/contact" variant="ghost">
                Request a consultation
              </Button>
            </div>
          </div>

          <div className="animate-fade-up-delay-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted-bg shadow-md lg:aspect-[5/4]">
              <Image
                src="/images/hero-coaching.jpg"
                alt="Two adults pressing their palms together during a standing exercise in a bright living room"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="img-fade object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-black/35 via-transparent to-transparent lg:block" />
              <FocusCard className="absolute bottom-4 left-4 right-4 hidden rounded-xl border border-border bg-background/95 p-4 shadow-sm backdrop-blur-sm lg:block" />
            </div>
            <FocusCard className="mt-4 rounded-xl border border-border bg-background p-4 shadow-sm lg:hidden" />
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="What we do"
          title="Parkinson's fitness in Atlanta"
          description="Time Strong Health provides one-on-one, in-home fitness and wellness programs designed specifically for older adults and people living with Parkinson's Disease and other neurological movement challenges."
        />
        <p className="max-w-3xl text-lg text-muted">
          We focus on what matters most in daily life: moving with confidence,
          staying strong, and supporting fall-risk reduction — all in the comfort and
          privacy of your own home.
        </p>
      </Section>

      <Section tone="muted" id="who-we-serve">
        <SectionHeading
          eyebrow="Who we serve"
          title="Support for clients, caregivers, and referring physicians"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <h3 className="text-2xl">For individuals</h3>
            <p className="mt-2 text-base text-muted">
              With Parkinson&apos;s & movement challenges
            </p>
            <ul className="mt-5 space-y-3 text-base">
              {forIndividuals.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="text-2xl">For caregivers</h3>
            <p className="mt-2 text-base text-muted">
              Partners and family members
            </p>
            <ul className="mt-5 space-y-3 text-base">
              {forCaregivers.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="text-2xl">For referring physicians</h3>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Time Strong Health bridges the gap between skilled rehabilitation
              and long-term functional fitness. Our founder, Hector A. Mallar,
              DPT, CSFS, brings over 15 years of experience working with active
              adults with movement challenges — now applied through private-pay
              fitness and wellness programming designed to sustain mobility,
              support fall-risk reduction goals, and support quality of life well beyond the
              episode of care.
            </p>
            <p className="mt-4 text-base text-muted">
              Looking for a trusted fitness and wellness resource for your
              patients post-discharge? Contact us to learn more or request our
              provider information packet.
            </p>
          </Card>
        </div>
      </Section>

      <Section id="programs">
        <SectionHeading
          eyebrow="Programs"
          title="Practical programming for lasting independence"
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {programs.map((program) => (
            <div
              key={program.title}
              className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted-bg">
                <Image
                  src={program.image}
                  alt={program.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="img-fade object-cover"
                />
              </div>
              <div className="p-6">
                <div className="mb-4 h-1.5 w-12 rounded-full bg-brand" />
                <h3 className="text-2xl">{program.title}</h3>
                <p className="mt-3 text-base text-muted">{program.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="concierge-fitness">
        <SectionHeading
          eyebrow="Concierge fitness"
          title="Concierge fitness for older adults in Atlanta"
          description="Private-pay, one-on-one coaching that comes to your home. No gym, no travel, and no waiting room — sessions happen on your schedule, in a familiar place."
        />
        <p className="max-w-3xl text-lg text-muted">
          It is for older adults, including people living with Parkinson&apos;s
          Disease and other neurological movement challenges, and the people
          who care for them. Serving {siteConfig.serviceArea}. There is no
          clinic or office to visit.
        </p>
        <div className="mt-6">
          <Button href="/concierge-fitness" variant="ghost">
            How concierge fitness works
          </Button>
        </div>
      </Section>

      <Section tone="dark" id="founder">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-lg lg:mx-0">
            <Image
              src="/images/founder-headshot.png"
              alt="Hector Mallar, founder of Time Strong Health"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="img-fade object-cover object-top"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Meet the founder"
              title="Hector A. Mallar, DPT, CSFS"
              light
            />
            <div className="max-w-3xl space-y-5 text-lg text-neutral-300">
              <p>
                Hector A. Mallar, DPT, CSFS founded Time Strong Health after
                watching his own grandparents navigate through movement
                challenges, and recognizing how few options existed between
                clinical rehab and going it alone.
              </p>
              <p>
                Hector brings over 15 years of experience optimizing movement and
                helping older adults work on fall-risk reduction through exercise,
                incorporating deep clinical knowledge into every session. Today, he
                applies that expertise through fitness and wellness programming —
                helping clients stay active, strong, and independent for as long as
                possible.
              </p>
              <Button href="/about" variant="primary">
                Learn more about our approach
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="brand-soft">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl">Ready to take the next step?</h2>
            <p className="mt-4 text-lg text-muted">
              Call or text today. Serving {siteConfig.serviceArea}.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href={siteConfig.phoneHref}>
                Call {siteConfig.phone}
              </Button>
              <Button href={siteConfig.emailHref} variant="ghost">
                {siteConfig.email}
              </Button>
            </div>
          </div>
          <Disclaimer />
        </div>
      </Section>
    </>
  );
}
