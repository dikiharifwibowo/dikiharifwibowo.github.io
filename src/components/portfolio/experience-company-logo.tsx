import type { ReactNode } from "react";

type ExperienceCompanyLogoProps = {
  company: string;
};

function LogoSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className="experience-item__company-mark"
      focusable="false"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

function DanaMark() {
  return (
    <LogoSvg>
      <circle cx="12" cy="12" fill="#0789d2" r="12" />
      <path
        d="M5 8.2c2.2 1.7 4.7 2.1 7.2 1.4l5.2-1.8c1-.3 1.7.2 1.7 1v6.1c0 .6-.4.8-.9.5-1.8-1.1-3.7-1.1-5.8-.4l-3.7 1.2c-1.4.4-2.7.2-3.7-.5V8.2Z"
        fill="white"
      />
    </LogoSvg>
  );
}

function QiscusMark() {
  return (
    <LogoSvg>
      <defs>
        <linearGradient id="qiscus-logo-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#92c957" />
          <stop offset="1" stopColor="#22aeb8" />
        </linearGradient>
      </defs>
      <path
        d="M8.2 3.1h7.6a5.1 5.1 0 0 1 5.1 5.1v6.1a5 5 0 0 1-1.2 3.2l.8 2.4-2.4-1.3a5 5 0 0 1-2.7.8H8.2a5.1 5.1 0 0 1-5.1-5.1V8.2a5.1 5.1 0 0 1 5.1-5.1Z"
        fill="none"
        stroke="url(#qiscus-logo-gradient)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.8"
      />
    </LogoSvg>
  );
}

function JavanMark() {
  return (
    <LogoSvg>
      <circle cx="12" cy="12" fill="#0789cc" r="12" />
      <path
        d="m8.8 5.6 4.1-1.1.4 1.3-4.1 1.1-.4-1.3ZM3.8 13.7l2.2-3.9 1.2 2.2-2 4.1-1.4-2.4Zm1.4 2.4 4.4-9.2h4.1l-4.5 9.2H5.2Zm5.1-4.2 2.1-4.3 4.4 8.5h-4.2l-2.3-4.2Zm4.8-4.3 2.2-4.2 3.1 5.7-2.2 4.3-3.1-5.8Z"
        fill="white"
      />
    </LogoSvg>
  );
}

function JakpatMark() {
  return (
    <LogoSvg>
      <circle cx="12" cy="12" fill="#0868c9" r="12" />
      <path
        d="M5.3 8.2a3 3 0 0 1 3-3h4.3a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-1.2l-2.1 2v-2a4 4 0 0 1-4-4V8.2Z"
        fill="white"
      />
      <path
        d="M10.4 7.2c-.7-.8-2-.7-2.5.2-.8 1.3.4 2.3 2.5 4 2.1-1.7 3.3-2.7 2.5-4-.5-.9-1.8-1-2.5-.2Z"
        fill="#0868c9"
      />
    </LogoSvg>
  );
}

export function ExperienceCompanyLogo({
  company,
}: ExperienceCompanyLogoProps) {
  let mark: ReactNode;

  switch (company) {
    case "DANA Indonesia":
      mark = <DanaMark />;
      break;
    case "Qiscus":
      mark = <QiscusMark />;
      break;
    case "PT Javan Cipta Solusi":
      mark = <JavanMark />;
      break;
    case "Jakpat":
      mark = <JakpatMark />;
      break;
    default:
      mark = company.slice(0, 1);
  }

  return (
    <span aria-hidden="true" className="experience-item__company-logo">
      {mark}
    </span>
  );
}
