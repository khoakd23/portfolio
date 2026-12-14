import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";
import { useLanguage } from "../i18n";
import { useLoading } from "../context/LoadingProvider";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  const { language, setLanguage, translate } = useLanguage();
  const { isLoading } = useLoading();

  useEffect(() => {
    const scrollController = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });
    lenis = scrollController;
    scrollController.stop();

    function raf(time: number) {
      scrollController.raf(time);
      animationFrame = requestAnimationFrame(raf);
    }
    let animationFrame = requestAnimationFrame(raf);

    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".header ul a[data-href]"),
    );
    const clickHandlers = links.map((element) => {
      const onClick = (event: MouseEvent) => {
        if (window.innerWidth <= 1024) return;
        const target = document.querySelector<HTMLElement>(element.dataset.href ?? "");
        if (!target) return;
        event.preventDefault();
        scrollController.scrollTo(target, { offset: 0, duration: 1.5 });
      };
      element.addEventListener("click", onClick);
      return { element, onClick };
    });

    const onResize = () => scrollController.resize();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      clickHandlers.forEach(({ element, onClick }) =>
        element.removeEventListener("click", onClick),
      );
      window.removeEventListener("resize", onResize);
      scrollController.destroy();
      if (lenis === scrollController) lenis = null;
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (isLoading) lenis.stop();
    else lenis.start();
  }, [isLoading]);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          KĐK
        </a>
        <a
          href="mailto:"
          className="navbar-connect"
          data-cursor="disable"
        >
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text={translate("GIỚI THIỆU")} />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text={translate("DỰ ÁN")} />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text={translate("LIÊN HỆ")} />
            </a>
          </li>
          <li className="language-switch" aria-label="Language">
            <button
              type="button"
              className={language === "vi" ? "language-option active" : "language-option"}
              aria-label="Tiếng Việt"
              aria-pressed={language === "vi"}
              onClick={() => setLanguage("vi")}
            >
              <svg viewBox="0 0 30 20" aria-hidden="true">
                <rect width="30" height="20" fill="#da251d" />
                <path d="m15 3 1.4 4.3H21l-3.7 2.7 1.4 4.3-3.7-2.7-3.7 2.7 1.4-4.3L9 7.3h4.6z" fill="#ff0" />
              </svg>
            </button>
            <button
              type="button"
              className={language === "en" ? "language-option active" : "language-option"}
              aria-label="English"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              <svg viewBox="0 0 30 20" aria-hidden="true">
                <rect width="30" height="20" fill="#fff" />
                <path d="M0 0h30v1.54H0zM0 3.08h30v1.54H0zM0 6.16h30v1.54H0zM0 9.24h30v1.54H0zM0 12.32h30v1.54H0zM0 15.4h30v1.54H0zM0 18.48h30V20H0z" fill="#b22234" />
                <path d="M0 0h12.5v10.77H0z" fill="#3c3b6e" />
                <path d="m2 2 1 .6L4 2l-.4 1 1 .7H3.4l-.4 1-.4-1H1.5l.9-.7zm5 0 1 .6L9 2l-.4 1 1 .7H8.4L8 4.7l-.4-1H6.5l.9-.7zm3.5 0 1 .6 1-.6-.4 1 1 .7h-1.2l-.4 1-.4-1H10l.9-.7zM4.5 5l1 .6 1-.6-.4 1 1 .7H5.9l-.4 1-.4-1H3.9l1-.7zm5 0 1 .6 1-.6-.4 1 1 .7h-1.2l-.4 1-.4-1H9.2l.9-.7zM2 8l1 .6L4 8l-.4 1 1 .7H3.4l-.4 1-.4-1H1.5l.9-.7zm5 0 1 .6L9 8l-.4 1 1 .7H8.4L8 10.7l-.4-1H6.5l.9-.7zm3.5 0 1 .6 1-.6-.4 1 1 .7h-1.2l-.4 1-.4-1H10l.9-.7z" fill="#fff" />
              </svg>
            </button>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
