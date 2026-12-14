import { useEffect, useRef } from "react";
import {
  FaBolt,
  FaBookOpen,
  FaBrain,
  FaChartLine,
  FaCode,
  FaFilm,
  FaGoogle,
  FaLayerGroup,
  FaMagnifyingGlassChart,
  FaMeta,
  FaRobot,
  FaVideo,
  FaVolumeHigh,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import {
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiCanva,
  SiGooglegemini,
  SiGoogleads,
  SiLinkedin,
  SiMeta,
  SiMicrosoftexcel,
  SiMicrosoftpowerpoint,
  SiMicrosoftword,
  SiNotion,
  SiPerplexity,
  SiPowerbi,
  SiTiktok,
  SiZalo,
} from "react-icons/si";
import type { IconType } from "react-icons";
import "./styles/TechStackNew.css";
import { useLanguage } from "../i18n";

interface TechItem {
  name: string;
  icon: IconType;
}

const techStack: TechItem[][] = [
  [
    { name: "ChatGPT", icon: FaRobot },
    { name: "Claude", icon: FaBrain },
    { name: "Gemini", icon: SiGooglegemini },
    { name: "Perplexity", icon: SiPerplexity },
    { name: "NotebookLM", icon: FaBookOpen },
    { name: "DeepSeek", icon: FaWandMagicSparkles },
    { name: "Grok", icon: FaBolt },
    { name: "Kling AI", icon: FaFilm },
    { name: "ElevenLabs", icon: FaVolumeHigh },
    { name: "Flow AI", icon: FaVideo },
    { name: "HeyGen AI", icon: FaVideo },
  ],
  [
    { name: "Google AI Studio", icon: FaGoogle },
    { name: "Claude Code", icon: FaCode },
    { name: "Meta Ads", icon: SiMeta },
    { name: "Google Ads", icon: SiGoogleads },
    { name: "TikTok Ads", icon: SiTiktok },
    { name: "LinkedIn Ads", icon: SiLinkedin },
    { name: "Zalo Ads", icon: SiZalo },
    { name: "Meta Business Suite", icon: FaMeta },
    { name: "LadiPage", icon: FaLayerGroup },
  ],
  [
    { name: "Canva", icon: SiCanva },
    { name: "Photoshop", icon: SiAdobephotoshop },
    { name: "Illustrator", icon: SiAdobeillustrator },
    { name: "CapCut", icon: FaFilm },
    { name: "Power BI", icon: SiPowerbi },
    { name: "Excel", icon: SiMicrosoftexcel },
    { name: "Kalodata", icon: FaChartLine },
  ],
  [
    { name: "Google Trends", icon: FaMagnifyingGlassChart },
    { name: "Word", icon: SiMicrosoftword },
    { name: "PowerPoint", icon: SiMicrosoftpowerpoint },
    { name: "Google Workspace", icon: FaGoogle },
    { name: "Notion", icon: SiNotion },
  ],
];

const TechStackNew = () => {
  const { translate } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only download/play the background video once the section is near the
  // viewport, so visitors who never scroll here don't pay for it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new">
      {/* Video Background */}
      <div className="techstack-video-container">
        <video
          ref={videoRef}
          preload="none"
          loop
          muted
          playsInline
          className="techstack-video"
        >
          <source src="/video/video.webm" type="video/webm" />
        </video>
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2>{translate("Công cụ chuyên môn")}</h2>
        
        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech, techIndex) => (
                <div
                  key={techIndex}
                  className="techstack-item"
                  title={tech.name}
                >
                  <tech.icon aria-hidden="true" />
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
