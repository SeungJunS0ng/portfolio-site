import { useLocation, useNavigationType } from "react-router-dom";
import { Footer } from "../../components/common/Footer/Footer";
import { TopButton } from "../../components/common/TopButton/TopButton";
import { About } from "./sections/About/About";
import { Contact } from "./sections/Contact/Contact";
import { Experience } from "./sections/Experience/Experience";
import { Projects } from "./sections/Projects/Projects";
import { Skills } from "./sections/Skills/Skills";
import styles from "./Home.module.css";

export function Home() {
  const { hash } = useLocation();
  const navigationType = useNavigationType();
  const smoothScroll = Boolean(hash) && navigationType !== "POP";

  return (
    <div className={styles.page}>
      <main className="page-enter" data-smooth-scroll={smoothScroll || undefined}>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <TopButton />
    </div>
  );
}
