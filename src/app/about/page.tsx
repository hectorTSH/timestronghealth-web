import type { Metadata } from "next";
import Image from "next/image";
import { Disclaimer } from "@/components/Disclaimer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { faqPageJson } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "In-Home Fitness for Older Adults in Atlanta",
  description:
    "In-home personal trainer for older adults in Atlanta, including Parkinson's fitness. Time Strong Health works one-on-one in Buckhead, Midtown, Sandy Springs, and Woodstock.",
  path: "/about",
});

const focusAreas = [
  {
    title: "Functional Mobility",
    description: "Moving with greater ease and confidence in daily activities",
  },
  {
    title: "Strength and Resilience",
    description:
      "Building the physical foundation to stay active and independent",
  },
  {
    title: "Balance and Fall-Risk Reduction",
    description:
      "Targeted strategies aimed at improving stability and supporting safer everyday movement",
  },
  {
    title: "Long-Term Independence",
    description: "Supporting your ability to live life on your terms",
  },
];

const differentiators = [
  {
    title: "Truly In-Home",
    description:
      "No gyms, no travel, no waiting rooms. Your sessions happen in your own home, on your schedule, in a familiar environment — which matters when you're managing movement challenges.",
  },
  {
    title: "Specialist-Level Expertise",
    description:
      "Our founder holds a doctorate in physical therapy with specialist certifications in senior fitness and fall prevention, backed by over 15 years of experience in the fitness and wellness industry — including years of dedicated work with neurological populations. That clinical depth informs every program we build, bridging the gap between where rehab ends and functional independence begins.",
  },
  {
    title: "More Than Exercise",
    description:
      "Sessions emphasize progressive fitness challenges scaled to your abilities, with intensity adjusted for safety. Clients should have medical clearance for exercise when appropriate; this is fitness coaching, not therapy.",
  },
  {
    title: "A Relationship, Not a Transaction",
    description:
      "We're here for the long term. As your needs change, your Exercise Program adapts. We track progress, celebrate wins, and adjust when things get harder.",
  },
];

const faqs = [
  {
    question: "Where do sessions happen?",
    answer:
      "In the client's home in Buckhead, Midtown, Sandy Springs, and Woodstock. There is no clinic or office to visit.",
  },
  {
    question: "Who is this for?",
    answer:
      "Older adults in Atlanta, including people living with Parkinson's Disease and other neurological movement challenges, and the people who care for them.",
  },
  {
    question: "Is this physical therapy, and does Medicare cover it?",
    answer:
      "No. This is fitness and wellness coaching. It is not physical therapy, it is not a medically necessary treatment, and it is not covered by Medicare or insurance. Clients should have medical clearance for exercise when appropriate.",
  },
  {
    question: "How do I ask about a session?",
    answer: `Call or text ${siteConfig.phone} or email ${siteConfig.email}. We typically respond within 24–48 hours.`,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqPageJson(faqs) }}
      />
      <Section className="hero-wash border-b border-border pb-12 pt-16 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-dark">
              About
            </p>
            <h1 className="max-w-4xl text-4xl sm:text-5xl">
              In-home personal trainer for older adults in Atlanta
            </h1>
            <p className="mt-6 max-w-3xl text-xl text-muted">
              Time Strong Health provides personalized, one-on-one fitness and
              wellness programs delivered directly in your home. We work exclusively
              with older adults, focusing on those living with Parkinson&apos;s
              Disease and other neurological movement challenges — and the people
              who care for them.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted-bg shadow-md">
            <Image
              src="/images/about-outdoors.jpg"
              alt="An older couple walking together on a peaceful wooded path"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="img-fade object-cover"
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl space-y-5 text-lg text-muted">
          <p>
            Our programs are designed to complement or follow skilled
            rehabilitation, helping you maintain gains and continue building
            strength, balance, and confidence long after therapy ends.{" "}
            <strong className="font-semibold text-foreground">
              This is not physical therapy.
            </strong>{" "}
            This is ongoing fitness and wellness, guided by someone who
            understands movement challenges.
          </p>
          <p>
            Living with movement challenges doesn&apos;t mean movement has to
            stop. The right program — designed around your goals, abilities,
            and daily life — can make a meaningful difference in how
            you feel and what you&apos;re able to do.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Concierge fitness for older adults in Atlanta" />
        <p className="max-w-3xl text-lg text-muted">
          Time Strong Health provides concierge in-home fitness for older adults
          in Atlanta and the surrounding areas — Buckhead, Midtown, Sandy Springs,
          and Woodstock. Sessions are private-pay and one-on-one, in your own
          home, on your schedule. No gyms, no travel, no waiting rooms, and no
          clinic or office to visit.
        </p>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Every session"
          title="Parkinson's fitness in Atlanta"
          description="Personalized, progressive fitness focused on the foundations that support independence at home and in the community."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {focusAreas.map((item) => (
            <Card key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-base text-muted">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-border bg-muted-bg shadow-md">
            <Image
              src="/images/about-coaching.jpg"
              alt="A fitness coach guiding an older adult through a seated stretch indoors"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="img-fade object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Caregivers"
              title="Movement challenges affect the whole household"
              description="Partners and family members often become caregivers overnight — with little guidance on how to help safely or sustainably."
            />
            <p className="max-w-3xl text-lg text-muted">
              Time Strong Health provides caregivers with practical education and
              coaching: strategies for supporting movement and daily activity
              safely, and ways to protect your own physical and emotional
              well-being. You don&apos;t have to figure this out alone.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="brand-soft">
        <SectionHeading
          eyebrow="Why Time Strong Health"
          title="What sets our approach apart"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {differentiators.map((item) => (
            <Card key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-base text-muted">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="questions">
        <SectionHeading title="Common questions" />
        <div className="grid gap-6 lg:grid-cols-2">
          {faqs.map((item) => (
            <Card key={item.question}>
              <h3 className="text-2xl">{item.question}</h3>
              <p className="mt-3 text-base text-muted">{item.answer}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl">Ready to get started?</h2>
            <p className="mt-3 text-lg text-muted">
              Call {siteConfig.phone} or reach out online.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href={siteConfig.phoneHref}>
                Call {siteConfig.phone}
              </Button>
              <Button
                href={siteConfig.emailHref}
                variant="ghost"
                className="max-w-full whitespace-normal"
              >
                Email {siteConfig.email}
              </Button>
            </div>
          </div>
          <Disclaimer className="max-w-xl" />
        </div>
      </Section>
    </>
  );
}
