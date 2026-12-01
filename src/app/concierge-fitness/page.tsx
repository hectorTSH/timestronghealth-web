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
  title: "Concierge Fitness for Older Adults in Atlanta",
  description:
    "Concierge fitness for older adults in Atlanta. Private-pay, one-on-one sessions in the client's home across Buckhead, Midtown, Sandy Springs, and Woodstock.",
  path: "/concierge-fitness",
});

const whatItMeans = [
  {
    title: "The session comes to you",
    description:
      "No gyms, no travel, no waiting rooms. Sessions happen in your own home, on your schedule, in a familiar environment.",
  },
  {
    title: "One-on-one, and private-pay",
    description:
      "Fitness and wellness coaching for one person at a time. Private-pay, and not covered by Medicare or insurance.",
  },
  {
    title: "Caregivers are part of it",
    description:
      "Practical coaching for partners and family members is available in-home or online, including ways to support movement safely and protect your own body.",
  },
] as const;

const focusAreas = [
  {
    title: "Functional mobility",
    description: "Moving with greater ease and confidence in daily activities.",
  },
  {
    title: "Strength and resilience",
    description: "Building the physical foundation to stay active and independent.",
  },
  {
    title: "Balance and fall-risk reduction",
    description:
      "Practical, progressive strategies aimed at improving stability and supporting safer everyday movement.",
  },
  {
    title: "Long-term independence",
    description:
      "Programs that adapt as your needs change, so the work can continue after rehab ends.",
  },
] as const;

const faqs = [
  {
    question: "What does concierge fitness mean at Time Strong Health?",
    answer:
      "Private-pay, one-on-one fitness and wellness coaching in your home, on your schedule. There is no gym to travel to, no waiting room, and no clinic or office to visit.",
  },
  {
    question: "Who is concierge fitness for?",
    answer:
      "Older adults in Atlanta, including people living with Parkinson's Disease and other neurological movement challenges, and the people who care for them.",
  },
  {
    question: "Where do sessions happen?",
    answer:
      "In the client's home in Buckhead, Midtown, Sandy Springs, and Woodstock. There is no clinic or office to visit.",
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

export default function ConciergeFitnessPage() {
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
              Concierge fitness · Atlanta
            </p>
            <p className="font-serif text-2xl italic text-brand sm:text-3xl">
              The session comes to you.
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl sm:text-5xl">
              Concierge fitness for older adults in Atlanta
            </h1>
            <p className="mt-6 max-w-3xl text-xl text-muted">
              Time Strong Health brings private-pay, one-on-one fitness and
              wellness coaching to your home. It is for older adults, including
              people living with Parkinson&apos;s Disease and other neurological
              movement challenges, and the people who care for them. Serving{" "}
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
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted-bg shadow-md">
            <Image
              src="/images/fitness-home.jpg"
              alt="An older adult stretching on a yoga mat in a bright living room"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="img-fade object-cover"
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="What it means here"
          title="Concierge means the coach comes to the home"
          description="Same fitness and wellness work as the rest of Time Strong Health. The difference people ask about is where it happens, and that it stays one-on-one."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {whatItMeans.map((item) => (
            <Card key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-base text-muted">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Every session"
          title="Built around daily life at home"
          description="Personalized, progressive fitness. Intensity is scaled to the person in front of us, and the program changes when needs change."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {focusAreas.map((item) => (
            <Card key={item.title}>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-3 text-base text-muted">{item.description}</p>
            </Card>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-lg text-muted">
          Programs are designed to complement or follow skilled rehabilitation,
          and to keep building strength, balance, and confidence after therapy
          ends.{" "}
          <strong className="font-semibold text-foreground">
            This is not physical therapy.
          </strong>{" "}
          For a referring physician, it is a private-pay fitness resource for
          someone leaving rehab, not a medical treatment.
        </p>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Where"
              title="Your home, in our Atlanta service area"
            />
            <div className="max-w-3xl space-y-5 text-lg text-muted">
              <p>
                Sessions are in the client&apos;s home in Buckhead, Midtown,
                Sandy Springs, and Woodstock. There is no gym to drive to and
                no clinic or office to visit.
              </p>
              <p>
                The Woodstock address on this website is a mailbox for mail
                only. It is not a place to come for a session.
              </p>
            </div>
          </div>
          <Card>
            <h3 className="text-2xl">Who leads the work</h3>
            <p className="mt-3 text-base text-muted">
              Hector A. Mallar, DPT, CSFS founded Time Strong Health. He holds
              a doctorate in physical therapy and specialist certifications in
              senior fitness and fall prevention, with over 15 years of
              experience working with older adults and movement challenges.
              That background informs the fitness programming. The sessions
              themselves are wellness coaching, not therapy.
            </p>
            <Button href="/about" variant="ghost" className="mt-6">
              More about the approach
            </Button>
          </Card>
        </div>
      </Section>

      <Section tone="muted" id="questions">
        <SectionHeading
          eyebrow="Questions"
          title="Concierge fitness, in plain language"
        />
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
            <h2 className="text-3xl sm:text-4xl">Ready to talk it through?</h2>
            <p className="mt-3 max-w-xl text-lg text-muted">
              Call or text {siteConfig.phone}, or send a message. We typically
              respond within 24–48 hours.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href={siteConfig.phoneHref}>
                Call {siteConfig.phone}
              </Button>
              <Button href="/contact" variant="ghost">
                Contact the practice
              </Button>
            </div>
          </div>
          <Disclaimer className="max-w-xl" />
        </div>
      </Section>
    </>
  );
}
