import { Link } from "react-router-dom";
import { config } from "../config";
import { projectDetails } from "../data/projectDetails";
import "./MyWorks.css";
import { useLanguage } from "../i18n";

const MyWorks = () => {
  const { language, translate } = useLanguage();
  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          {translate("← Trang chủ")}
        </Link>
        <h1>
          {language === "vi" ? (
            <>
              Dự án <span>tiêu biểu</span>
            </>
          ) : (
            translate("Dự án tiêu biểu")
          )}
        </h1>
        <p>{translate("Dự án nổi bật")}</p>
      </div>

      <div className="myworks-grid">
        {config.projects.map((project, index) => {
          const isInternalLink = Boolean(project.link?.startsWith("/"));
          const projectDetail = projectDetails.find(
            (detail) => detail.title === project.title,
          );
          const cardContent = (
            <>
              <div className="myworks-card-number">0{index + 1}</div>
              <div className="myworks-card-image">
                <img src={project.image} alt={translate(project.title)} loading="lazy" decoding="async" />
              </div>
              <div className="myworks-card-info">
                <h3>{translate(project.title)}</h3>
                <p className="myworks-card-category">{translate(project.category)}</p>
                <p className="myworks-card-description">{translate(project.description)}</p>
                <p className="myworks-card-tech">{translate(project.technologies)}</p>
              </div>
            </>
          );

          if (projectDetail) {
            return (
              <Link
                className="myworks-card"
                key={project.id}
                data-cursor="disable"
                to={`/work/${projectDetail.slug}`}
              >
                {cardContent}
              </Link>
            );
          }

          if (isInternalLink) {
            return (
              <Link
                className="myworks-card"
                key={project.id}
                data-cursor="disable"
                to={project.link}
              >
                {cardContent}
              </Link>
            );
          }

          return (
            <a
              className="myworks-card"
              key={project.id}
              data-cursor="disable"
              href={project.link || undefined}
              target={project.link ? "_blank" : undefined}
              rel={project.link ? "noopener noreferrer" : undefined}
            >
              {cardContent}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default MyWorks;
