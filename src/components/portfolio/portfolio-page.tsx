import { Button } from "@/components/ui/button";
import {
  caseStudies,
  experience,
  socialLinks,
  technicalAreas,
} from "@/data/portfolio";
import { CaseStudyCard } from "./case-study-card";
import { ExperienceCompanyLogo } from "./experience-company-logo";
import { ProfileReadmePanel } from "./profile-readme-panel";
import { WorkbenchNavigation } from "./workbench-navigation";
import { GitHubIcon, LinkedInIcon } from "./social-icons";
import { ThemeToggle } from "./theme-toggle";
import { MobileSidebar } from "./mobile-sidebar";

export default function PortfolioPage() {
  return (
    <div className="workbench-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="workbench-topbar">
        <a
          aria-label="Dikih Arif Wibowo, overview"
          className="workbench-brand"
          href="#overview"
        >
          <span aria-hidden="true" className="workbench-brand__mark">
            D<span>/</span>A
          </span>
          <span className="workbench-brand__name">Dikih Arif Wibowo</span>
        </a>

        <div className="workbench-topbar__context">
          <span className="workbench-topbar__dot" />
          <span>{experience[0].role.toUpperCase()}</span>
          <span aria-hidden="true" className="workbench-topbar__separator">
            /
          </span>
          <span>{experience[0].company.toUpperCase()}</span>
        </div>

        <a className="workbench-topbar__location" href="#contact">
          <svg
            aria-hidden="true"
            className="workbench-topbar__flag"
            fill="none"
            viewBox="0 0 18 12"
          >
            <path
              d="M1 1.2C6 1.2 11 .2 17 1.8c.3 1.4-.3 3.5 0 5C11 5.2 6 6.2 1 6.2Z"
              fill="#ce1126"
            />
            <path
              d="M1 6.2C6 6.2 11 5.2 17 6.8c.3 1.4-.3 3.5 0 5C11 10.2 6 11.2 1 11.2Z"
              fill="#fff"
            />
          </svg>
          Jakarta, ID <span aria-hidden="true">↗</span>
        </a>
        <MobileSidebar />
      </header>

      <div className="workbench-layout">
        <aside className="workbench-sidebar">
          <WorkbenchNavigation />
          <ThemeToggle />
        </aside>

        <main className="workbench-main" id="main-content">
          <div className="workbench-content">
            <section
              aria-labelledby="hero-heading"
              className="hero-section"
              id="overview"
            >
              <div className="hero-section__grid">
                <div className="hero-section__copy">
                  <p className="section-eyebrow">
                    <span className="section-eyebrow__mark" />
                    FORWARD DEPLOYED ENGINEERING{" "}
                    <span aria-hidden="true">/</span>{" "}
                    JAKARTA, INDONESIA
                  </p>
                  <h1 id="hero-heading">
                    From real-world problems
                    <span>to shipped software.</span>
                  </h1>
                  <p className="hero-section__intro">
                    I&apos;m Dikih, a {experience[0].role} at{" "}
                    {experience[0].company},
                    connecting product needs with hands-on delivery across
                    user-facing journeys and backend systems.
                  </p>

                  <div className="hero-actions">
                    <Button
                      className="workbench-button workbench-button--primary"
                      nativeButton={false}
                      render={<a href="#work" />}
                      size="lg"
                    >
                      Explore selected work{" "}
                      <span aria-hidden="true">↓</span>
                    </Button>
                    <a
                      className="workbench-button workbench-button--secondary"
                      href={socialLinks.linkedin}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <LinkedInIcon />
                      LinkedIn <span aria-hidden="true">↗</span>
                    </a>
                  </div>

                  <div className="hero-section__metadata">
                    <span>FOCUS</span>
                    <p>
                      Turning business and user needs into features ·
                      Frontend &amp; backend
                      development · Testing &amp; quality
                    </p>
                  </div>
                </div>

                <ProfileReadmePanel />
              </div>
            </section>

            <section
              aria-labelledby="work-heading"
              className="content-section work-section"
              id="work"
            >
              <div className="section-heading">
                <div>
                  <p className="section-eyebrow">02 / SELECTED WORK</p>
                  <h2 id="work-heading">
                    Account recovery.
                    <br />
                    Deals. Feeds. Merchant transfers.
                  </h2>
                </div>
                <p className="section-heading__note">
                  Product work spanning self-service recovery, DANA Deals,
                  Feeds and Connection SSR, and dependable merchant transfers.
                </p>
              </div>

              <div className="case-list">
                {caseStudies.map((study) => (
                  <CaseStudyCard key={study.id} study={study} />
                ))}
              </div>
            </section>

            <section
              aria-labelledby="toolbox-heading"
              className="content-section toolbox-section"
              id="toolbox"
            >
              <div className="section-heading">
                <div>
                  <p className="section-eyebrow">03 / ENGINEERING RANGE</p>
                  <h2 id="toolbox-heading">
                    Product-minded.
                    <br />
                    Production-aware.
                  </h2>
                </div>
                <p className="section-heading__note">
                  A practical approach that connects the user journey to the
                  system details behind it.
                </p>
              </div>

              <div className="capability-list">
                {technicalAreas.map((area) => (
                  <article className="capability-row" key={area.number}>
                    <span aria-hidden="true" className="capability-row__number">
                      {area.number}
                    </span>
                    <div className="capability-row__copy">
                      <h3>{area.title}</h3>
                      <p>{area.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="experience-heading"
              className="content-section experience-section"
              id="experience"
            >
              <div className="section-heading">
                <div>
                  <p className="section-eyebrow">04 / EXPERIENCE.LOG</p>
                  <h2 id="experience-heading">The path so far.</h2>
                </div>
                <p className="section-heading__note">
                  A progression through product teams, customer problems, and
                  increasingly end-to-end engineering work.
                </p>
              </div>

              <ol className="experience-list">
                {experience.map((entry, index) => (
                  <li
                    className="experience-item"
                    key={`${entry.company}-${entry.role}`}
                  >
                    <span
                      aria-hidden="true"
                      className="experience-item__index"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="experience-item__role">
                      <h3>{entry.role}</h3>
                      <div className="experience-item__company">
                        <ExperienceCompanyLogo company={entry.company} />
                        <p>{entry.company}</p>
                      </div>
                    </div>
                    <p className="experience-item__focus">{entry.focus}</p>
                    <p className="experience-item__period">{entry.period}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section
              aria-labelledby="contact-heading"
              className="contact-section"
              id="contact"
            >
              <div className="contact-section__content">
                <p className="section-eyebrow">05 / CONTACT.MD</p>
                <h2 id="contact-heading">
                  Let&apos;s build
                  <span>something useful.</span>
                </h2>
                <p className="contact-section__copy">
                  I enjoy connecting with people building thoughtful products
                  and engineering teams.
                </p>
                <div className="contact-actions">
                  <Button
                    className="workbench-button workbench-button--primary"
                    nativeButton={false}
                    render={
                      <a
                        href={socialLinks.linkedin}
                        rel="noopener noreferrer"
                        target="_blank"
                      />
                    }
                    size="lg"
                  >
                    <LinkedInIcon />
                    Say hello on LinkedIn{" "}
                    <span aria-hidden="true">↗</span>
                  </Button>
                  <a
                    className="contact-actions__github"
                    href={socialLinks.github}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <GitHubIcon />
                    Explore GitHub <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <div className="contact-section__file" aria-hidden="true">
                contact.md
              </div>
            </section>

            <footer className="site-footer">
              <span>© Dikih Arif Wibowo</span>
              <span>PRODUCT ENGINEERING / JAKARTA, ID</span>
              <a href="#overview">
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
