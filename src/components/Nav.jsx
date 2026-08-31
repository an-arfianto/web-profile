import { useState } from "react";

const SECTIONS = [
    { key: "1", id: "about", label: "About" },
    { key: "2", id: "edu", label: "Education" },
    { key: "3", id: "cert", label: "Certificates" },
    { key: "4", id: "contact", label: "Contact" },
];

export default function Nav({ activeSection, onNavigate }) {
    const [open, setOpen] = useState(false);

    const go = (id) => {
        onNavigate(id);
        setOpen(false);
    };

    return (
        <header className={`nav${open ? " is-open" : ""}`}>
            <a className="nav_brand" href="#top">
                Personal Identity
            </a>

            <button
                className="nav_toggle"
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="primary-nav"
                aria-label="Toggle navigation"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav id="primary-nav" className="nav_links">
                {SECTIONS.map((section) => (
                    <button
                        key={section.id}
                        type="button"
                        className={`nav_link${activeSection === section.id ? " is-active" : ""}`}
                        onClick={() => go(section.id)}
                    >
                        <span className="tab-index">{section.key.padStart(2, "0")}</span>
                        {section.label}
                    </button>
                ))}
            </nav>
        </header>
    );
}

export { SECTIONS };
