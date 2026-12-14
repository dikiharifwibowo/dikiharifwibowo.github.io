export type CaseStudyDetail = {
  label: string;
  description: string;
};

export type CaseStudy = {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  details: CaseStudyDetail[];
  capabilities: string[];
  tone: "lime" | "blue";
};

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  focus: string;
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/dikiharifwibowo/",
  github: "https://github.com/dikiharifwibowo",
};

export const caseStudies: CaseStudy[] = [
  {
    id: "account-recovery",
    number: "01",
    category: "SELF-SERVICE / ACCOUNT RECOVERY",
    title: "Creating more paths back into an account",
    summary:
      "Recovery journeys for people who can no longer use an old number or need to move to a new one.",
    details: [
      {
        label: "The challenge",
        description:
          "An expired or recycled number—and new numbers already registered elsewhere—could leave users without a clear way to continue.",
      },
      {
        label: "My contribution",
        description:
          "Built eligibility checks and recovery steps across post-login and non-login Change Number journeys.",
      },
      {
        label: "Engineering scope",
        description:
          "Extended the journey for edge cases and contributed scoped backend work as the recovery product evolved.",
      },
      {
        label: "Outcome",
        description:
          "Added self-service paths for recovery situations that previously lacked an in-product route or depended on manual support.",
      },
    ],
    capabilities: [
      "Self-service product flows",
      "Edge-case handling",
      "Frontend + backend delivery",
    ],
    tone: "lime",
  },
  {
    id: "dana-deals-revamp",
    number: "02",
    category: "PRODUCT REVAMP / DANA DEALS",
    title: "Revamping DANA Deals around business needs",
    summary:
      "A product revamp aligning DANA Deals with business needs while serving millions of users.",
    details: [
      {
        label: "Product goal",
        description:
          "Revamp DANA Deals to align the experience with business needs.",
      },
      {
        label: "My contribution",
        description:
          "Contributed engineering work to the DANA Deals revamp.",
      },
      {
        label: "Reach",
        description:
          "The experience caters to millions of users.",
      },
    ],
    capabilities: ["Product revamp", "Business alignment", "Large-scale product"],
    tone: "lime",
  },
  {
    id: "merchant-money-transfers",
    number: "03",
    category: "MONEY MOVEMENT / MERCHANTS",
    title: "Reliable transfers with affordable merchant fees",
    summary:
      "Engineering work supporting a reliable money-transfer system with affordable admin fees for merchants.",
    details: [
      {
        label: "Product goal",
        description:
          "Provide reliable money transfers with affordable admin fees for merchants.",
      },
      {
        label: "My contribution",
        description:
          "Contributed to engineering work supporting DANA's merchant transfer system.",
      },
      {
        label: "Merchant value",
        description:
          "Dependable money movement with admin fees that remain affordable for merchants.",
      },
    ],
    capabilities: ["Money transfer", "Reliability", "Merchant experience"],
    tone: "blue",
  },
  {
    id: "dana-feeds-ssr",
    number: "04",
    category: "H5 ENGINEERING / DANA FEEDS",
    title: "Bringing DANA Feeds and Connection onto SSR",
    summary:
      "Led H5/frontend implementation across DANA Feeds and DANA Connection, navigating legacy technology constraints while improving responsiveness and release control.",
    details: [
      {
        label: "The challenge",
        description:
          "Deliver a responsive experience on a legacy stack while giving the team more control over releases.",
      },
      {
        label: "My contribution",
        description:
          "Led the SSR implementation for Feeds and DANA Connection, evaluating technology options and validating the approach with a proof of concept.",
      },
      {
        label: "Tracking & observability",
        description:
          "Implemented onboarding and error tracking on the introduction and notification pages so the team could monitor usage and issues.",
      },
      {
        label: "Quality",
        description:
          "Supported the implementation with unit tests achieving more than 95% coverage.",
      },
      {
        label: "Outcome",
        description:
          "Established DANA's first H5 SSR service and a foundation for evaluating faster content delivery and more controlled releases.",
      },
    ],
    capabilities: [
      "H5 / frontend engineering",
      "Server-side rendering",
      "Proof of concept",
      "Product tracking",
      "95%+ unit test coverage",
    ],
    tone: "blue",
  },
];

export const technicalAreas = [
  {
    number: "01",
    title: "Turning business and user needs into features",
    description:
      "Translate business needs and user edge cases into clear, reliable product flows.",
  },
  {
    number: "02",
    title: "Cross-stack delivery",
    description:
      "Frontend depth with hands-on production contributions in backend systems.",
  },
  {
    number: "03",
    title: "Quality through change",
    description:
      "Use testing and deliberate delivery to help teams change software with confidence.",
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: "Forward Deployed Engineer",
    company: "DANA Indonesia",
    period: "Feb 2022 — Present",
    focus:
      "Built self-service account recovery, contributed to DANA Deals and merchant transfers, and led SSR implementation for DANA Feeds and Connection.",
  },
  {
    role: "Senior Frontend Engineer",
    company: "Qiscus",
    period: "May 2021 — Feb 2022",
    focus:
      "Customer Contact features and WhatsApp Channel Credit payment top-ups.",
  },
  {
    role: "Senior Frontend Developer",
    company: "PT Javan Cipta Solusi",
    period: "Jan 2019 — May 2021",
    focus:
      "Frontend delivery for client projects, working across different product needs.",
  },
  {
    role: "Frontend Engineer",
    company: "Jakpat",
    period: "Mar 2018 — May 2018",
    focus: "Survey product features and member-get-member campaign work.",
  },
];
