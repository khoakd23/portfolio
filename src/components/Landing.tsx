import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";
import { useLanguage } from "../i18n";

const Landing = ({ children }: PropsWithChildren) => {
  const { language, translate } = useLanguage();
  const fullName = language === "en" ? "Kieu Dang Khoa" : config.developer.fullName;
  const nameParts = fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <p className="landing-greeting">{translate("Xin chào, tôi là")}</p>
            <h1 key={language}>
              {firstName.toUpperCase()}
              {' '}
              <br />
              {lastName && <span>{lastName.toUpperCase()}</span>}
            </h1>
          </div>
          <div className="landing-info">
            <h3>MARKETING</h3>
            <h2>
              <div className="landing-h2-info">FULL-STACK</div>
            </h2>
          </div>
          {/* Use the portrait where the 3D character is not rendered. */}
          <div className="mobile-photo">
            <img
              src="/images/kdk-mobile-portrait.png"
              alt={fullName}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
