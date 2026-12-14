import { experience, technicalAreas } from "@/data/portfolio";
import { ProfilePhotoPreview } from "@/components/portfolio/profile-photo-preview";

const profile = experience[0];

export function ProfileReadmePanel() {
  return (
    <section aria-label="Overview" className="readme-panel">
      <div className="readme-panel__topbar">
        <div className="readme-panel__file">
          <span aria-hidden="true" className="readme-panel__file-mark">
            #
          </span>
          <span>README.md</span>
        </div>
        <span className="readme-panel__meta">OVERVIEW / 01</span>
      </div>

      <div className="readme-panel__body">
        <div className="readme-panel__line">
          <span aria-hidden="true" className="readme-panel__line-number">
            01
          </span>
          <h2>
            <span className="readme-panel__syntax">#</span> Overview
          </h2>
          <ProfilePhotoPreview />
        </div>
        <dl className="readme-panel__facts">
          <div className="readme-panel__fact">
            <dt>role</dt>
            <dd>{profile.role}</dd>
          </div>
          <div className="readme-panel__fact">
            <dt>company</dt>
            <dd>{profile.company}</dd>
          </div>
          <div className="readme-panel__fact">
            <dt>focus</dt>
            <dd>{technicalAreas[0].title}</dd>
          </div>
          <div className="readme-panel__fact">
            <dt>delivery</dt>
            <dd>{technicalAreas[1].title}</dd>
          </div>
        </dl>
      </div>

      <div className="readme-panel__footer">
        <span className="readme-panel__footer-path">dikih / overview</span>
      </div>
    </section>
  );
}
