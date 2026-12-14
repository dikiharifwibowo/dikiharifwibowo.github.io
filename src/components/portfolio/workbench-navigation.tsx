"use client";

import { ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navigationItems = [
  { href: "#overview", label: "Overview", file: "README.md", number: "01" },
  { href: "#work", label: "Selected work", file: "work/", number: "02" },
  { href: "#toolbox", label: "Engineering", file: "toolbox.md", number: "03" },
  {
    href: "#experience",
    label: "Experience",
    file: "experience.log",
    number: "04",
  },
  { href: "#contact", label: "Contact", file: "contact.md", number: "05" },
];

type WorkbenchNavigationProps = {
  onNavigate?: () => void;
  variant?: "sidebar" | "drawer";
};

export function WorkbenchNavigation({
  onNavigate,
  variant = "sidebar",
}: WorkbenchNavigationProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [hasMoreSections, setHasMoreSections] = useState(false);

  useEffect(() => {
    if (variant === "drawer") return;

    const list = listRef.current;
    if (!list) return;

    const updateScrollHint = () => {
      setHasMoreSections(
        list.scrollWidth > list.clientWidth + list.scrollLeft + 1,
      );
    };

    updateScrollHint();
    list.addEventListener("scroll", updateScrollHint, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollHint);
    resizeObserver.observe(list);

    return () => {
      list.removeEventListener("scroll", updateScrollHint);
      resizeObserver.disconnect();
    };
  }, [variant]);

  return (
    <nav
      aria-label="Portfolio sections"
      className={`workbench-nav workbench-nav--${variant}`}
    >
      <p className="workbench-nav__heading">WORKSPACE</p>
      <ul
        className="workbench-nav__list"
        id={`portfolio-section-links-${variant}`}
        ref={listRef}
      >
        {navigationItems.map((item) => (
          <li key={item.href}>
            <a
              className="workbench-nav__link"
              href={item.href}
              onClick={onNavigate}
            >
              <span aria-hidden="true" className="workbench-nav__number">
                {item.number}
              </span>
              <span className="workbench-nav__link-copy">
                <span className="workbench-nav__label">{item.label}</span>
                <span className="workbench-nav__file">{item.file}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {variant === "sidebar" && hasMoreSections && (
        <button
          aria-controls={`portfolio-section-links-${variant}`}
          aria-label="Show more portfolio sections"
          className="workbench-nav__scroll-button"
          onClick={() =>
            listRef.current?.scrollBy({
              left: listRef.current.clientWidth * 0.7,
              behavior: "smooth",
            })
          }
          type="button"
        >
          <ChevronRight aria-hidden="true" size={18} />
        </button>
      )}
    </nav>
  );
}
