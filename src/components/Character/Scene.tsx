import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading, setIsLoading } = useLoading();

  useEffect(() => {
    const canvas = canvasDiv.current;
    if (canvas) {
      let active = true;
      let animationFrame = 0;
      let introTimeout: ReturnType<typeof setTimeout> | undefined;
      let loadedCharacter: THREE.Object3D | null = null;
      let mixer: THREE.AnimationMixer | undefined;
      const controller = new AbortController();
      let cleanupCharacterTimelines: (() => void)[] = [];
      let cleanupResizeTimelines: (() => void) | undefined;

      const rect = canvas.getBoundingClientRect();
      const container = { width: rect.width, height: rect.height };
      const aspect = container.width / container.height;
      const scene = sceneRef.current;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.devicePixelRatio < 2,
        powerPreference: "high-performance",
      });
      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      canvas.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
      camera.position.z = 10;
      camera.position.set(0, 13.1, 24.7);
      camera.zoom = 1.1;
      camera.updateProjectionMatrix();

      let headBone: THREE.Object3D | null = null;
      let screenLight: THREE.Object3D | null = null;

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      const progress = setProgress((value) => setLoading(value));
      const { loadCharacter, dispose } = setCharacter(
        renderer,
        scene,
        camera,
        controller.signal,
      );
      const resizeRenderer = () => {
        const bounds = canvasDiv.current?.getBoundingClientRect();
        if (!bounds || bounds.width === 0 || bounds.height === 0) return;
        renderer.setSize(bounds.width, bounds.height);
        camera.aspect = bounds.width / bounds.height;
        camera.updateProjectionMatrix();
      };
      const onResize = () => {
        if (!loadedCharacter) {
          resizeRenderer();
          return;
        }
        cleanupCharacterTimelines.forEach((cleanup) => cleanup());
        cleanupCharacterTimelines = [];
        cleanupResizeTimelines?.();
        cleanupResizeTimelines = handleResize(
          renderer,
          camera,
          canvasDiv,
          loadedCharacter,
        );
      };
      window.addEventListener("resize", onResize);

      void loadCharacter()
        .then((gltf) => {
          if (!active || !gltf) return;
          const animations = setAnimations(gltf);
          if (hoverDivRef.current) {
            animations.hover(gltf, hoverDivRef.current);
          }
          mixer = animations.mixer;
          loadedCharacter = gltf.scene;
          scene.add(loadedCharacter);
          resizeRenderer();
          headBone = loadedCharacter.getObjectByName("spine006") || null;
          screenLight = loadedCharacter.getObjectByName("screenlight") || null;
          cleanupCharacterTimelines = [
            setCharTimeline(loadedCharacter, camera),
            setAllTimeline(),
          ];
          void progress.loaded().then(() => {
            if (!active) return;
            introTimeout = setTimeout(() => {
              if (!active) return;
              light.turnOnLights();
              animations.startIntro();
            }, 2500);
          });
        })
        .catch((error: unknown) => {
          if (!active) return;
          console.error("Unable to load the 3D character model.", error);
          setLoading(100);
          setIsLoading(false);
        });

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };
      let debounce: number | undefined;
      let touchTarget: HTMLElement | null = null;
      const onTouchMove = (event: TouchEvent) =>
        handleTouchMove(event, (x, y) => (mouse = { x, y }));
      const onTouchStart = (event: TouchEvent) => {
        touchTarget = event.target as HTMLElement;
        debounce = setTimeout(() => {
          touchTarget?.addEventListener("touchmove", onTouchMove, { passive: true });
        }, 200);
      };

      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchstart", onTouchStart);
        landingDiv.addEventListener("touchend", onTouchEnd);
      }
      const animate = () => {
        if (!active) return;
        animationFrame = requestAnimationFrame(animate);
        if (headBone) {
          handleHeadRotation(
            headBone,
            mouse.x,
            mouse.y,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp
          );
          light.setPointLight(screenLight);
        }
        const delta = clock.getDelta();
        if (mixer) {
          mixer.update(delta);
        }
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        active = false;
        controller.abort();
        dispose();
        cancelAnimationFrame(animationFrame);
        clearTimeout(debounce);
        if (introTimeout !== undefined) clearTimeout(introTimeout);
        progress.cancel();
        cleanupCharacterTimelines.forEach((cleanup) => cleanup());
        cleanupResizeTimelines?.();
        mixer?.stopAllAction();
        light.dispose();
        window.removeEventListener("resize", onResize);
        document.removeEventListener("mousemove", onMouseMove);
        touchTarget?.removeEventListener("touchmove", onTouchMove);
        scene.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          child.geometry.dispose();
          const materials = Array.isArray(child.material)
            ? child.material
            : [child.material];
          materials.forEach((material) => {
            Object.values(material).forEach((value) => {
              if (value instanceof THREE.Texture) value.dispose();
            });
            material.dispose();
          });
        });
        scene.clear();
        renderer.dispose();
        if (renderer.domElement.parentElement === canvas) {
          canvas.removeChild(renderer.domElement);
        }
        if (landingDiv) {
          landingDiv.removeEventListener("touchstart", onTouchStart);
          landingDiv.removeEventListener("touchend", onTouchEnd);
        }
      };
    }
  }, [setIsLoading, setLoading]);

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;
