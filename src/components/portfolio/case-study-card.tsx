"use client";

import { Dialog } from "@base-ui/react/dialog";
import {
  Building2,
  Expand,
  MessagesSquare,
  Smartphone,
  TicketPercent,
  type LucideIcon,
  X,
} from "lucide-react";
import Image from "next/image";
import type { CaseStudy } from "@/data/portfolio";

type CaseStudyCardProps = {
  study: CaseStudy;
};

const productVisuals: Record<
  string,
  {
    primary: LucideIcon;
    image: {
      src: string;
      alt: string;
      caption: string;
      cutout?: boolean;
    };
  }
> = {
  "account-recovery": {
    primary: Smartphone,
    image: {
      src: "/images/account-recovery-change-number.png",
      alt: "DANA Change Number screen showing the registered phone number and a change-number action",
      caption: "Change Number recovery flow",
      cutout: true,
    },
  },
  "dana-deals-revamp": {
    primary: TicketPercent,
    image: {
      src: "/images/dana-deals-vouchers-v2.png",
      alt: "Two mobile app screens showing DANA Deals voucher browsing and a voucher detail",
      caption: "DANA Deals voucher browsing and details",
    },
  },
  "merchant-money-transfers": {
    primary: Building2,
    image: {
      src: "/images/merchant-disbursement-dashboard.png",
      alt: "DANA Enterprise disbursement dashboard showing top-up and transfer statuses",
      caption: "DANA Disbursement dashboard",
    },
  },
  "dana-feeds-ssr": {
    primary: MessagesSquare,
    image: {
      src: "/images/dana-feeds-phones.png",
      alt: "Two phones showing the DANA Feeds experience",
      caption: "DANA Feeds and DANA Connection",
    },
  },
};

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  const { primary: PrimaryIcon, image } = productVisuals[study.id];

  return (
    <article
      aria-labelledby={`${study.id}-title`}
      className={`case-study-card case-study-card--${study.tone}`}
    >
      <header className="case-study-card__file">
        <div className="case-study-card__file-info">
          <span className="case-study-card__file-path">
            work/{study.id}.md
          </span>
          <span aria-hidden="true" className="case-study-card__number">
            {study.number}
          </span>
        </div>
        <div aria-hidden="true" className="case-study-card__visual">
          <span className="case-study-card__visual-icon">
            <PrimaryIcon size={22} strokeWidth={1.8} />
          </span>
        </div>
      </header>

      <div className="case-study-card__content">
        <div className="case-study-card__intro">
          <p className="case-study-card__category">{study.category}</p>
          <h3 id={`${study.id}-title`}>{study.title}</h3>
          <p className="case-study-card__summary">{study.summary}</p>
        </div>

        <dl className="case-study-card__details">
          {study.details.map((detail) => (
            <div className="case-study-card__detail" key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.description}</dd>
            </div>
          ))}
        </dl>

        <ul className="case-study-card__tags" aria-label="Capabilities demonstrated">
          {study.capabilities.map((capability) => (
            <li className="case-study-card__tag" key={capability}>
              {capability}
            </li>
          ))}
        </ul>

        <figure className="case-study-card__figure">
          <Dialog.Root>
            <Dialog.Trigger
              aria-label={`Preview larger image: ${image.caption}`}
              className="case-study-card__image-trigger"
            >
              <div
                className={`case-study-card__media${image.cutout ? " case-study-card__media--cutout" : ""}`}
              >
                <div className="case-study-card__image-stage">
                  <Image
                    alt=""
                    className={`case-study-card__image${image.cutout ? " case-study-card__image--cutout" : ""}`}
                    fill
                    sizes="240px"
                    src={image.src}
                  />
                </div>
                <span aria-hidden="true" className="case-study-card__zoom-icon">
                  <Expand size={15} />
                </span>
              </div>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="image-lightbox__backdrop" />
              <Dialog.Popup className="image-lightbox__popup">
                <div className="image-lightbox__header">
                  <Dialog.Title className="image-lightbox__title">
                    {image.caption}
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Close image preview"
                    className="image-lightbox__close"
                  >
                    <X aria-hidden="true" size={18} />
                  </Dialog.Close>
                </div>
                <div className="image-lightbox__image-shell">
                  <Image
                    alt={image.alt}
                    className="image-lightbox__image"
                    fill
                    sizes="90vw"
                    src={image.src}
                  />
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
          <figcaption>{image.caption}</figcaption>
        </figure>
      </div>
    </article>
  );
}
