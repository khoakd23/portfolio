import { FaEnvelope, FaFacebookF, FaLinkedinIn, FaPhone } from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { useEffect } from "react";
import { useLanguage } from "../i18n";
import { config } from "../config";

const SocialIcons = () => {
  const { translate } = useLanguage();
  useEffect(() => {
    const social = document.getElementById("social");
    if (!social) return;

    const animations: {
      element: HTMLElement;
      frameId: number;
      onMouseMove: (event: MouseEvent) => void;
    }[] = [];

    social.querySelectorAll<HTMLElement>(":scope > span").forEach((elem) => {
      const link = elem.querySelector<HTMLElement>(".social-icon-control");
      if (!link) return;
      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;
      const onMouseMove = (e: MouseEvent) => {
        const currentRect = elem.getBoundingClientRect();
        const x = e.clientX - currentRect.left;
        const y = e.clientY - currentRect.top;

        if (x < currentRect.width && x > 0 && y < currentRect.height && y > 0) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      const animation = { element: elem, frameId: 0, onMouseMove };
      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        animation.frameId = requestAnimationFrame(updatePosition);
      };

      elem.addEventListener("mousemove", onMouseMove);
      animations.push(animation);
      updatePosition();
    });

    return () => {
      animations.forEach(({ element, frameId, onMouseMove }) => {
        element.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(frameId);
      });
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <button
            type="button"
            className="social-icon-control social-phone"
            aria-label={`${translate("Số điện thoại")} ${config.contact.phone}`}
          >
            <FaPhone />
            <span className="social-phone-tooltip" aria-hidden="true">
              {config.contact.phone}
            </span>
          </button>
        </span>
        <span>
          <a
            className="social-icon-control"
            href={config.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            className="social-icon-control"
            href={config.contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
        </span>
        <span>
          <a
            className="social-icon-control"
            href={`mailto:${config.contact.email}`}
            aria-label="Gmail"
          >
            <FaEnvelope />
          </a>
        </span>
      </div>
    </div>
  );
};

export default SocialIcons;
