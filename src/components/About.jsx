import {
    SiCss,
    SiHtml5,
    SiJavascript,
    SiLinux,
    SiNodedotjs,
    SiReact,
    SiVuedotjs,
} from "react-icons/si";

export default function About() {
    return (
        <section className="section" id="about">
            <span className="eyebrow">Entry No. 01</span>
            <h2 className="section-heading">About Me</h2>

            <div className="about_grid">
                <div className="about_copy">
                    <p className="about_intro">
                        Learning <s>not really</s> everything
                    </p>
                    <p>
                        Learning multiple programming language since college and interesting about
                        web development
                    </p>
                    <p>
                        I'm also interested about linux, mobile app development, RESTful API, and of
                        course gaming
                    </p>
                </div>

                <div className="about_skills">
                    <span className="about_skills-label">Currently Learning</span>
                    <ul className="about_skills-grid">
                        <li>
                            <SiHtml5 className="about_skill-icon" />
                            <span>HTML</span>
                        </li>
                        <li>
                            <SiCss className="about_skill-icon" />
                            <span>CSS</span>
                        </li>
                        <li>
                            <SiJavascript className="about_skill-icon" />
                            <span>JavaScript</span>
                        </li>
                        <li>
                            <SiNodedotjs className="about_skill-icon" />
                            <span>Node.js</span>
                        </li>
                        <li>
                            <SiReact className="about_skill-icon" />
                            <span>React Native</span>
                        </li>
                        <li>
                            <SiReact className="about_skill-icon" />
                            <span>React (Web)</span>
                        </li>
                        <li>
                            <SiVuedotjs className="about_skill-icon" />
                            <span>Vue.js</span>
                        </li>
                        <li>
                            <SiLinux className="about_skill-icon" />
                            <span>Linux</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
