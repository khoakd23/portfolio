import {
  createContext,
  PropsWithChildren,
  useContext,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import Loading from "../components/Loading";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const LoadingContext = createContext<LoadingType | null>(null);

let hasCompletedInitialLoading = false;

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const { pathname } = useLocation();
  const [isLoading, setIsLoadingState] = useState(() => {
    // Skip loading on mobile
    if (window.innerWidth <= 768) return false;
    return !hasCompletedInitialLoading;
  });
  const [loading, setLoading] = useState(0);

  const setIsLoading = useCallback((state: boolean) => {
    if (!state) {
      hasCompletedInitialLoading = true;
    }
    setIsLoadingState(state);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      hasCompletedInitialLoading = true;
      setIsLoadingState(false);
    }
  }, [pathname]);

  const value = {
    isLoading,
    setIsLoading,
    setLoading,
  };
  useEffect(() => {
    // Auto-start animations on mobile since there's no 3D model
    if (window.innerWidth <= 768) {
      import("../components/utils/initialFX").then((module) => {
        if (module.initialFX) {
          setTimeout(() => {
            module.initialFX();
          }, 100);
        }
      });
    }
  }, []);

  useEffect(() => {}, [loading]);

  return (
    <LoadingContext.Provider value={value as LoadingType}>
      {isLoading && pathname === "/" && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};
