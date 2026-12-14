import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { config } from "../config";
import { Link } from "react-router-dom";
import { projectDetails } from "../data/projectDetails";
import { useLanguage } from "../i18n";

gsap.registerPlugin(ScrollTrigger);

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
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 769px)");
    let cleanupTimeline = () => {};
    let hasDesktopTimeline = false;

    const setupTimeline = () => {
      cleanupTimeline();
      cleanupTimeline = () => {};
      hasDesktopTimeline = false;
      if (!desktopQuery.matches) {
        ScrollTrigger.refresh();
        return;
      }

      const section = document.querySelector<HTMLElement>(".work-section");
      const container = document.querySelector<HTMLElement>(".work-container");
      const track = document.querySelector<HTMLElement>(".work-flex");
      const cards = track?.querySelectorAll<HTMLElement>(".work-box");
      const lastCard = cards?.[cards.length - 1];
      if (!section || !container || !track || !lastCard) return;

      const getTranslateX = () => {
        const currentX = Number(gsap.getProperty(track, "x")) || 0;
        const lastCardRight = lastCard.getBoundingClientRect().right - currentX;
        return Math.max(0, lastCardRight - container.getBoundingClientRect().right);
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          id: "work",
          invalidateOnRefresh: true,
        },
      });

      timeline.to(track, {
        x: () => -getTranslateX(),
        ease: "none",
      });

      hasDesktopTimeline = true;
      cleanupTimeline = () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
        gsap.set(track, { clearProps: "transform" });
        hasDesktopTimeline = false;
      };
      ScrollTrigger.refresh();
    };

    const handleResize = () => {
      if (desktopQuery.matches !== hasDesktopTimeline) setupTimeline();
      else ScrollTrigger.refresh();
    };

    setupTimeline();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cleanupTimeline();
    };
  }, [language]);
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
