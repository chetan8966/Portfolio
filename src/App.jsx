import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import FxLayer from "@/components/fx/FxLayer";
import ThemePicker from "@/components/ThemePicker";
import { site } from "@/data/site";

// Page sections (was app/page.js in the Next project).
import PhoneTrack from "@/components/PhoneTrack";
import Brands from "@/components/Brands";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/ProjectModal";

// Mirrors the original RootLayout body. The three font-family CSS variables
// (--font-schibsted / --font-dm-mono / --font-big-shoulders) are defined in
// styles/fonts.css via @font-face instead of next/font/local. The pre-paint
// theme bootstrap script lives in index.html.
export default function App() {
  return (
    <>
      <Preloader name={site.wordmark} />
      <FxLayer />
      <Cursor />
      {/* Outside SmoothScroll: its transform would trap this fixed element. */}
      <ThemePicker />
      <SmoothScroll>
        <Nav />
        <main>
          <PhoneTrack />
          <Brands />
          <Process />
          <Contact />
          <Footer />
          <ProjectModal />
        </main>
      </SmoothScroll>
    </>
  );
}
