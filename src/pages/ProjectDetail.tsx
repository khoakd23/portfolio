import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { config } from "../config";
import { projectDetails, type ProjectBlock, type ProjectImage, type TableCell } from "../data/projectDetails";
import ChartView, { rich } from "./ProjectCharts";
import "./ProjectDetail.css";
import { useLanguage } from "../i18n";

type Translate = (text: string) => string;

const Note = ({ text, t }: { text?: string; t: Translate; scope?: boolean }) =>
  text ? (
    <p className="pd-note">
      {rich(t(text))}
    </p>
  ) : null;

const Photo = ({ image, t, className = "" }: { image: ProjectImage; t: Translate; className?: string }) => (
  <img
    className={`pd-photo ${className}`}
    src={image.src}
    alt={t(image.alt)}
    loading="lazy"
    decoding="async"
    style={{ aspectRatio: image.ratio, objectPosition: image.position }}
  />
);

const Cell = ({ cell, t }: { cell: TableCell; t: Translate }) =>
  typeof cell === "string" ? (
    <td>{rich(t(cell))}</td>
  ) : (
    <td className={`pd-tone pd-tone--${cell.tone}`}>{cell.text}</td>
  );

const Gallery = ({ block, t }: { block: Extract<ProjectBlock, { type: "gallery" }>; t: Translate }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const step = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className="pd-gallery">
      <div className="pd-gallery-head">
        <div>
          {block.kicker && <p className="pd-kicker">{t(block.kicker)}</p>}
          {block.heading && <h3>{t(block.heading)}</h3>}
        </div>
        {block.items.length > 2 && (
          <div className="pd-gallery-buttons">
            <button type="button" onClick={() => step(-1)} aria-label={t("Ảnh trước")} data-cursor="disable">
              ←
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t("Ảnh sau")} data-cursor="disable">
              →
            </button>
          </div>
        )}
      </div>
      <div
        className="pd-gallery-track"
        ref={trackRef}
        tabIndex={0}
        data-lenis-prevent
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
        }}
      >
        {block.items.map((item) => (
          <figure key={item.src + item.alt}>
            <Photo image={item} t={t} />
            <figcaption>{t(item.alt)}</figcaption>
          </figure>
        ))}
      </div>
      <Note text={block.caption} t={t} scope={false} />
    </div>
  );
};

const Videos = ({ block, t }: { block: Extract<ProjectBlock, { type: "videos" }>; t: Translate }) => {
  const [activeVideo, setActiveVideo] = useState<(typeof block.items)[number] | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeVideo) return;

    const page = document.querySelector<HTMLElement>(".project-detail-page");
    const previousOverflow = page?.style.overflowY;
    if (page) page.style.overflowY = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (page) page.style.overflowY = previousOverflow ?? "";
      triggerRef.current?.focus();
    };
  }, [activeVideo]);

  return (
    <>
      <div className="pd-videos">
        {block.items.map((video) => (
          <figure className="pd-video-card" key={video.src}>
            <button
              type="button"
              className="pd-video-preview"
              aria-label={`${t("Phát video")} ${t(video.alt)}`}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActiveVideo(video);
              }}
              data-cursor="disable"
            >
              <video
                src={video.src}
                poster={video.poster}
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
              />
              <span className="pd-video-play-icon" aria-hidden="true">▶</span>
            </button>
            <figcaption>{t(video.alt)}</figcaption>
          </figure>
        ))}
      </div>
      {activeVideo && (
        <div
          className="pd-video-modal"
          onClick={() => setActiveVideo(null)}
          role="presentation"
        >
          <div
            className="pd-video-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={t(activeVideo.alt)}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="pd-video-close"
              aria-label={t("Đóng video")}
              onClick={() => setActiveVideo(null)}
            >
              ×
            </button>
            <video src={activeVideo.fullSrc} controls autoPlay playsInline />
          </div>
        </div>
      )}
    </>
  );
};

const Block = ({ block, t }: { block: ProjectBlock; t: Translate }) => {
  switch (block.type) {
    case "chapter":
      return (
        <header className="pd-chapter">
          <span className="pd-chapter-number">
            {t("Chương")} {block.number}
          </span>
          <h2>{t(block.title)}</h2>
          <p>{t(block.tags)}</p>
        </header>
      );
    case "scqa":
      return (
        <div className="pd-scqa">
          {block.items.map((item, index) => (
            <div key={item.label} className={index === block.items.length - 1 ? "is-answer" : ""}>
              <h4>{t(item.label)}</h4>
              <p>{rich(t(item.text))}</p>
            </div>
          ))}
        </div>
      );
    case "text":
      return (
        <div className="pd-text">
          {block.kicker && <p className="pd-kicker">{t(block.kicker)}</p>}
          {block.heading && <h3>{t(block.heading)}</h3>}
          {block.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{rich(t(paragraph))}</p>
          ))}
          {block.bullets && (
            <ul className="pd-bullets">
              {block.bullets.map((bullet) => (
                <li key={bullet}>{rich(t(bullet))}</li>
              ))}
            </ul>
          )}
          {block.callouts?.map((callout) => (
            <div className="pd-callout" key={callout.label}>
              <b>{t(callout.label)}</b>
              <p>{rich(t(callout.text))}</p>
            </div>
          ))}
          <Note text={block.note} t={t} />
          <Note text={block.caption} t={t} scope={false} />
        </div>
      );
    case "quote":
      return (
        <div>
          <blockquote className={`pd-quote ${block.small ? "pd-quote--small" : ""}`}>{t(block.text)}</blockquote>
          <Note text={block.caption} t={t} scope={false} />
        </div>
      );
    case "table":
      return (
        <div className="pd-table-block">
          {block.heading && <h3>{t(block.heading)}</h3>}
          <div className="pd-table-scroll">
            <table className="pd-table">
              <thead>
                <tr>
                  {block.columns.map((column) => (
                    <th key={column}>{t(column)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, index) => (
                  <tr key={index}>
                    {row.map((cell, cellIndex) => (
                      <Cell key={cellIndex} cell={cell} t={t} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Note text={block.note} t={t} />
          <Note text={block.caption} t={t} scope={false} />
        </div>
      );
    case "split":
      return (
        <div className={`pd-split ${block.align === "center" ? "pd-split--center" : ""}`}>
          <div className="pd-stack">
            {block.left.map((child, index) => (
              <Block key={index} block={child} t={t} />
            ))}
          </div>
          <div className="pd-stack">
            {block.right.map((child, index) => (
              <Block key={index} block={child} t={t} />
            ))}
          </div>
        </div>
      );
    case "images":
      return (
        <figure className={`pd-images pd-images--${block.layout}`}>
          {block.layout === "feature" ? (
            <div className="pd-feature-frame" style={{ aspectRatio: block.frame ?? "3/2" }}>
              {block.images.map((image) => (
                <Photo key={image.src} image={image} t={t} />
              ))}
            </div>
          ) : (
            block.images.map((image) => <Photo key={image.src} image={image} t={t} />)
          )}
          {block.caption && (
            <figcaption className="pd-note">{rich(t(block.caption))}</figcaption>
          )}
        </figure>
      );
    case "gallery":
      return <Gallery block={block} t={t} />;
    case "videos":
      return <Videos block={block} t={t} />;
    case "tiles":
      return (
        <div>
          <div
            className="pd-tiles"
            data-count={block.items.length}
            style={{ ["--tile-cols" as string]: Math.min(block.items.length, 4) }}
          >
            {block.items.map((item) => (
              <div key={item.label}>
                <strong>{t(item.value)}</strong>
                <span>{t(item.label)}</span>
              </div>
            ))}
          </div>
          <Note text={block.note} t={t} />
        </div>
      );
    case "flow":
      return (
        <div>
          {block.heading && <h3 className="pd-block-heading">{t(block.heading)}</h3>}
          <ol className="pd-flow" style={{ ["--cols" as string]: block.columns ?? block.steps.length }}>
            {block.steps.map((step, index) => (
              <li key={step.title}>
                <span className="pd-flow-index">{String(index + 1).padStart(2, "0")}</span>
                <b>{t(step.title)}</b>
                <span>{t(step.text)}</span>
              </li>
            ))}
          </ol>
          <Note text={block.note} t={t} />
        </div>
      );
    case "ladder":
      return (
        <div className="pd-ladder">
          {block.items.map((item) => (
            <div key={item.title}>
              <b>{t(item.title)}</b>
              <span>{t(item.text)}</span>
            </div>
          ))}
        </div>
      );
    case "org":
      return (
        <div>
          {block.heading && <h3 className="pd-block-heading">{t(block.heading)}</h3>}
          <div className="pd-org">
            {block.levels.map((level, index) => (
              <div className="pd-org-level" key={index}>
                {level.map((node, nodeIndex) => (
                  <div className={`pd-org-node ${node.key ? "is-key" : ""}`} key={nodeIndex}>
                    <b>{t(node.title)}</b>
                    <span>{t(node.text)}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {block.paragraphs?.map((paragraph) => (
            <p className="pd-paragraph" key={paragraph}>
              {rich(t(paragraph))}
            </p>
          ))}
          <Note text={block.note} t={t} />
        </div>
      );
    case "cards":
      return (
        <div>
          {block.heading && <h3 className="pd-block-heading">{t(block.heading)}</h3>}
          {block.intro && <p className="pd-paragraph">{rich(t(block.intro))}</p>}
          <div className="pd-cards" style={{ ["--cols" as string]: block.columns ?? 3 }}>
            {block.items.map((item, index) => (
              <article className={`pd-card ${item.images ? "" : "pd-card--plain"}`} key={index}>
                {item.images && (
                  <div className={`pd-card-media ${item.images.length > 1 ? "pd-card-media--pair" : ""}`}>
                    {item.images.map((image) => (
                      <Photo key={image.src} image={image} t={t} />
                    ))}
                  </div>
                )}
                {item.title && <h4>{t(item.title)}</h4>}
                {item.kicker && <p className="pd-kicker">{t(item.kicker)}</p>}
                {item.lines.map((line) => (
                  <p key={line}>{rich(t(line))}</p>
                ))}
                <Note text={item.note} t={t} />
              </article>
            ))}
          </div>
          {block.outro && <p className="pd-paragraph">{rich(t(block.outro))}</p>}
        </div>
      );
    case "lesson":
      return (
        <aside className="pd-lesson">
          <b>{t(block.title)}</b> {rich(t(block.text))}
        </aside>
      );
    case "chart":
      return <ChartView chart={block.chart} t={t} />;
  }
};

const ProjectDetailPage = () => {
  const { translate } = useLanguage();
  const { slug } = useParams();
  const projectIndex = projectDetails.findIndex((project) => project.slug === slug);
  const project = projectDetails[projectIndex];

  if (!project) {
    return <Navigate to="/#work" replace />;
  }

  const projectImage = config.projects.find(
    (item) => item.title === project.title,
  )?.image;
  const selectedWorkPath = "/#work";
  const previousProject = projectDetails[projectIndex - 1];
  const nextProject = projectDetails[projectIndex + 1];
  const chapters = project.blocks.filter(
    (block): block is Extract<ProjectBlock, { type: "chapter" }> => block.type === "chapter",
  );
  const scrollToChapter = (number: string) => {
    const target = document.getElementById(`${project.slug}-chapter-${number}`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <main className="project-detail-page">
      <div className="project-detail-content">
        <Link
          className="project-detail-back"
          to={selectedWorkPath}
          data-cursor="disable"
        >
          ← {translate("Dự án tiêu biểu")}
        </Link>

        <header className="project-detail-header">
          <p>0{projectIndex + 1} / 0{projectDetails.length}</p>
          <h1>{translate(project.title)}</h1>
          <p className="pd-header-kicker">{translate(project.kicker)}</p>
          {chapters.length === 0 && <h2>{translate(project.headline)}</h2>}
        </header>

        {projectImage && (
          <figure className="project-detail-hero">
            <img src={projectImage} alt={translate(project.title)} />
          </figure>
        )}

        <section className="project-detail-story" aria-label={translate("Chi tiết dự án")}>
          <div className="pd-role">
            <div className="pd-role-meta">
              <div>
                <span>{translate("Vai trò")}</span>
                <strong>{translate(project.role.title)}</strong>
              </div>
              <div>
                <span>{translate("Thời gian")}</span>
                <strong>{translate(project.period)}</strong>
              </div>
            </div>
            <p>{rich(translate(project.role.text))}</p>
          </div>

          {chapters.length > 1 && (
            <nav className="pd-toc" aria-label={translate("Nội dung dự án")}>
              <p className="pd-kicker">{translate("Nội dung dự án")}</p>
              <ol>
                {chapters.map((chapter) => (
                  <li key={chapter.number}>
                    <button type="button" onClick={() => scrollToChapter(chapter.number)} data-cursor="disable">
                      <span>{chapter.number}</span>
                      {translate(chapter.title)}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {project.blocks.map((block, index) => (
            <div
              className={`pd-block pd-block--${block.type} ${
                block.type === "text" && !block.paragraphs && !block.bullets && !block.callouts ? "pd-block--lead" : ""
              }`}
              key={`${project.slug}-${index}`}
              id={block.type === "chapter" ? `${project.slug}-chapter-${block.number}` : undefined}
            >
              <Block block={block} t={translate} />
            </div>
          ))}
        </section>

        <nav className="project-detail-navigation" aria-label={translate("Điều hướng dự án")}>
          {previousProject ? (
            <Link
              to={`/work/${previousProject.slug}`}
              className="project-navigation-link"
              aria-label={`${translate("Quay lại dự án trước")}: ${translate(previousProject.title)}`}
              data-cursor="disable"
            >
              <span className="project-navigation-circle">
                <span aria-hidden="true">←</span>
                <span>{translate("Trước")}</span>
              </span>
              <strong>{translate(previousProject.title)}</strong>
            </Link>
          ) : (
            <Link
              to={selectedWorkPath}
              className="project-navigation-link"
              aria-label={translate("Quay lại danh sách dự án tiêu biểu")}
              data-cursor="disable"
            >
              <span className="project-navigation-circle">
                <span aria-hidden="true">←</span>
                <span>{translate("Quay lại")}</span>
              </span>
              <strong>{translate("Dự án tiêu biểu")}</strong>
            </Link>
          )}

          {nextProject ? (
            <Link
              to={`/work/${nextProject.slug}`}
              className="project-navigation-link project-navigation-next"
              aria-label={`${translate("Đến dự án tiếp theo")}: ${translate(nextProject.title)}`}
              data-cursor="disable"
            >
              <span className="project-navigation-circle">
                <span aria-hidden="true">→</span>
                <span>{translate("Tiếp")}</span>
              </span>
              <strong>{translate(nextProject.title)}</strong>
            </Link>
          ) : (
            <Link
              to={selectedWorkPath}
              className="project-navigation-link project-navigation-next"
              aria-label={`${translate("Tiếp")}: ${translate("Quay lại danh sách dự án tiêu biểu")}`}
              data-cursor="disable"
            >
              <span className="project-navigation-circle">
                <span aria-hidden="true">→</span>
                <span>{translate("Tiếp")}</span>
              </span>
              <strong>{translate("Về danh sách dự án")}</strong>
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
};

export default ProjectDetailPage;
