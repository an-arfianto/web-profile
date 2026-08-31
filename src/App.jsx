import { useEffect, useState } from "react";
import Nav, { SECTIONS } from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Education from "./components/Edu.jsx";
import Certificates from "./components/Cert.jsx";
import Contact from "./components/Contact.jsx";
import { SiNeovim, SiReact } from "react-icons/si";

function goToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
    const [activeSection, setActiveSection] = useState("");

    // highlight navbar when on section.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) setActiveSection(visible.target.id);
            },
            { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
        );

        SECTIONS.forEach((section) => {
            const el = document.getElementById(section.id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <Nav activeSection={activeSection} onNavigate={goToSection} />

            <main id="top">
                <Hero />
                <About />
                <Education />
                <Certificates />
                <Contact />
            </main>

            <footer className="footer">
                <p>
                    Built with <SiReact /> and <SiNeovim />
                </p>
            </footer>
        </>
    );
}
