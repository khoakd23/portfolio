import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";
import { LanguageProvider, useLanguage } from "./i18n";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
import { LoadingProvider } from "./context/LoadingProvider";

const LocalizedFallback = ({ text }: { text: string }) => {
  const { translate } = useLanguage();
  return <div>{translate(text)}</div>;
};

const HomeLayout = () => (
  <LoadingProvider>
    <Suspense>
      <MainContainer>
        <Suspense>
          <CharacterModel />
        </Suspense>
      </MainContainer>
    </Suspense>
  </LoadingProvider>
);

const App = () => {
  return (
    <BrowserRouter>
      <LanguageProvider>
      <Routes>
        <Route path="/" element={<HomeLayout />} />
        <Route
          path="/work/:slug"
          element={
            <Suspense
              fallback={
                <div className="project-detail-loading" role="status">
                  <LocalizedFallback text="Đang tải nội dung dự án..." />
                </div>
              }
            >
              <ProjectDetail />
            </Suspense>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<LocalizedFallback text="Đang tải..." />}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<LocalizedFallback text="Đang tải..." />}>
              <Play />
            </Suspense>
          }
        />
      </Routes>
      </LanguageProvider>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
};

export default App;
