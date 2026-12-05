import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { Splash } from "./components/Splash";
import { Application } from "./pages/Application";
import { Contact } from "./pages/Contact";
import { Download } from "./pages/Download";
import { Faq } from "./pages/Faq";
import { Features } from "./pages/Features";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Pricing } from "./pages/Pricing";
import { Profile } from "./pages/Profile";
import { Project } from "./pages/Project";

export function App() {
  return (
    <>
      <Splash />
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="application" element={<Application />} />
          <Route path="fonctionnalites" element={<Features />} />
          <Route path="telechargement" element={<Download />} />
          <Route path="tarifs" element={<Pricing />} />
          <Route path="profil" element={<Profile />} />
          <Route path="projet" element={<Project />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
