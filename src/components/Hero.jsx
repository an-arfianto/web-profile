export default function Hero() {
    return (
        <section className="hero">
            <img className="hero_photo" src="/profile.jpg" alt="profile" />
            <span className="eyebrow">Curriculum Vitae</span>
            <h1 className="hero_name">Arif Nur Arfianto</h1>
            <p className="hero_tagline">Keep learning something useful</p>
            <dl className="hero_meta">
                <div>
                    <dt>Location</dt>
                    <dd>D.I. Yogyakarta, Indonesia</dd>
                </div>
            </dl>
            <a className="hero_cta" href="#about">
                Read the record ↓
            </a>
        </section>
    );
}
