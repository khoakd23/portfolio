import { FaEnvelope, FaFacebookF, FaLinkedinIn, FaPhone } from "react-icons/fa6";
import { MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { useLanguage } from "../i18n";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const { language, translate } = useLanguage();
  useEffect(() => {
    const contactTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
        end: "bottom center",
        toggleActions: "play none none none",
      },
    });

    // Animate title from bottom
    contactTimeline.fromTo(
      ".contact-section h3",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    // Animate contact boxes with stagger from bottom
    contactTimeline.fromTo(
      ".contact-box",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.4"
    );

    // Clean up
    return () => {
      contactTimeline.kill();
    };
  }, []);

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>{language === "en" ? "Kieu Dang Khoa" : config.developer.fullName}</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>{translate("Liên hệ trực tiếp")}</h4>
            <div className="contact-detail">
              <FaPhone aria-hidden="true" />
              <span>{config.contact.phone}</span>
            </div>
            <div className="contact-detail">
              <FaEnvelope aria-hidden="true" />
              <span>{config.contact.email}</span>
            </div>
          </div>
          <div className="contact-box">
            <h4>{translate("Mạng xã hội")}</h4>
            <div className="contact-detail">
              <FaLinkedinIn aria-hidden="true" />
              <span>LinkedIn</span>
            </div>
            <div className="contact-detail">
              <FaFacebookF aria-hidden="true" />
              <span>Facebook</span>
            </div>
          </div>
          <div className="contact-box">
            <h2>
              {translate("Tôi đang tìm kiếm cơ hội phát triển chuyên sâu về Brand Marketing và Integrated Marketing, nơi tôi có thể đóng góp bằng tư duy khách hàng, năng lực thực thi và góc nhìn thương mại.")}
            </h2>
          </div>
        </div>
        <div className="contact-footer-bottom">
          <h5>
            <MdCopyright aria-hidden="true" /> {new Date().getFullYear()}
          </h5>
        </div>
      </div>
    </div>
  );
};

export default Contact;
