import { PropsWithChildren, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackNew from "./TechStackNew";
import CreativeProduct from "./CreativeProduct";
import CertificatesAndResearch from "./CertificatesAndResearch";
import setSplitText from "./utils/splitText";
import { useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenis } from "./Navbar";
import { useLoading } from "../context/LoadingProvider";

const MainContainer = ({ children }: PropsWithChildren) => {
  const { pathname, hash } = useLocation();
  const { isLoading } = useLoading();
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth <= 768);
  const [shouldRenderCharacter, setShouldRenderCharacter] = useState(false);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
      setIsMobile(window.innerWidth <= 768);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/" || !hash || isLoading) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      secondFrame = requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(hash);
        if (!target) return;
        if (lenis) lenis.scrollTo(target, { immediate: true });
        else {
          const top = target.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top, behavior: "instant" });
        }
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [hash, isLoading, pathname]);

  useEffect(() => {
    if (window.innerWidth <= 1024) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;
    const win = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    const mountCharacter = () => setShouldRenderCharacter(true);

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(mountCharacter, { timeout: 1500 });
    } else {
      timeoutId = setTimeout(mountCharacter, 1200);
    }

    return () => {
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, [isDesktopView, isMobile]);

  useEffect(() => {
    const bg = document.querySelector<HTMLElement>(".site-bg-image");
    const section = document.querySelector<HTMLElement>(".whatIDO");
    if (!bg || !section) return;
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      // No end point: once past "Tôi mang lại", every section below keeps the plain color.
      onEnter: () => bg.classList.add("is-plain"),
      onLeaveBack: () => bg.classList.remove("is-plain"),
    });
    if (trigger.progress > 0) bg.classList.add("is-plain");
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    const onScroll = () =>
      document.body.classList.toggle("page-scrolled", window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("page-scrolled");
    };
  }, []);

  return (
    <div className="container-main">
      <div className="site-bg-image" aria-hidden="true" />
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && !isMobile && shouldRenderCharacter && children}
      <div className="container-main">
        <Landing />
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <CreativeProduct />
        <TechStackNew />
        <CertificatesAndResearch />
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
