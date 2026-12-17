import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { config } from "../config";
import { Link } from "react-router-dom";
import { projectDetails } from "../data/projectDetails";
import { useLanguage } from "../i18n";

const featuredProjectSlugs = [
  "hsa-education",
  "sandbox-ai-erp",
  "dday-agency",
  "hsb-vnu",
  "an-thai",
  "phu-hoa",
];

const featuredProjects = featuredProjectSlugs.map((slug) => {
  const detail = projectDetails.find((project) => project.slug === slug);
  if (!detail) throw new Error(`Missing project details for "${slug}"`);

  const project = config.projects.find((item) => item.title === detail.title);
  if (!project) throw new Error(`Missing project card data for "${detail.title}"`);

  return { detail, project };
});

const Work = () => {
  const { language, translate } = useLanguage();
  return (
    <>
      <div className="work-section" id="work">
        <div className="work-container section-container">
          <h2>
            {language === "vi" ? (
              <>
                Dự án <span>tiêu biểu</span>
              </>
            ) : (
              translate("Dự án tiêu biểu")
            )}
          </h2>
          <p className="work-scroll-note">{translate("Kéo sang ngang để xem dự án")}</p>
          <div className="work-flex">
            {featuredProjects.map(({ detail, project }, index) => (
              <Link
                className="work-box"
                key={project.id}
                to={`/work/${detail.slug}`}
                aria-label={`${translate("Xem chi tiết dự án")} ${translate(project.title)}`}
                data-cursor="disable"
              >
                <div className="work-info">
                  <div className="work-title">
                    <h3>0{index + 1}</h3>

                    <div>
                      <h4>{translate(project.title)}</h4>
                      <p>{translate(project.category)}</p>
                    </div>
                  </div>
                  <p>{translate(project.technologies)}</p>
                </div>
                <WorkImage image={project.image} alt={project.title} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Work;
