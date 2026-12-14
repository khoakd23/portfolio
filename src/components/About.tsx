import "./styles/About.css";
import { config } from "../config";
import { useLanguage } from "../i18n";

const About = () => {
  const { language, translate } = useLanguage();
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 key={`title-${language}`} className={language === "vi" ? "title" : "translated-title"}>
          {translate(config.about.title)}
        </h3>
        <p key={`copy-${language}`} className={language === "vi" ? "para" : "translated-para"}>
          {config.about.description
            .split("\n")
            .map((paragraph) => translate(paragraph))
            .join("\n")}
        </p>
      </div>
    </div>
  );
};

export default About;
