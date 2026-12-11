import { Footer } from "../../components/common/Footer/Footer";
import { TopButton } from "../../components/common/TopButton/TopButton";
import { About } from "./sections/About/About";
import { Contact } from "./sections/Contact/Contact";
import { Experience } from "./sections/Experience/Experience";
import { Projects } from "./sections/Projects/Projects";
import { Skills } from "./sections/Skills/Skills";
import styles from "./Home.module.css";

export function Home() {
  return (
    <div className={styles.page}>
      <main>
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
