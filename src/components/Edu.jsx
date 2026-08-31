export default function Edu() {
    return (
        <section className="section" id="edu">
            <span className="eyebrow">Entry No. 02</span>
            <h2 className="section-heading">Education History</h2>

            <ol className="card-catalog">
                <li className="index-card">
                    <div className="index-card_tab">2019 – 2026</div>
                    <div className="index-card_body">
                        <span className="index-card_number">No. 01</span>
                        <h3>Universitas Teknologi Yogyakarta</h3>
                        <p className="index-card_degree">S1 - Informatika</p>
                        <p className="index-card_location">D.I. Yogyakarta, Indonesia</p>
                    </div>
                </li>

                <li className="index-card">
                    <div className="index-card_tab">2015 – 2018</div>
                    <div className="index-card_body">
                        <span className="index-card_number">No. 02</span>
                        <h3>SMA Negeri 2 Playen</h3>
                        <p className="index-card_degree">IPA</p>
                        <p className="index-card_location">D.I. Yogyakarta, Indonesia</p>
                    </div>
                </li>
            </ol>
        </section>
    );
}
