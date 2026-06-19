import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="about-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600;700&display=swap');

        .about-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at 72% 28%, rgba(212,175,55,.14), transparent 35%),
            radial-gradient(circle at 18% 82%, rgba(37,99,235,.10), transparent 34%),
            #050505;
          color: white;
          font-family: 'Poppins', sans-serif;
        }

        .container {
          max-width: 1250px;
          margin: 0 auto;
          padding: 40px;
        }

        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 70px;
        }

        .logo {
          font-family: 'Cinzel', serif;
          color: #d4af37;
          text-decoration: none;
          font-size: 38px;
          font-weight: 700;
          letter-spacing: 6px;
        }

        .back {
          color: white;
          text-decoration: none;
          border: 1px solid rgba(255,255,255,.15);
          padding: 12px 22px;
          border-radius: 14px;
        }

        .eyebrow {
          color: #d4af37;
          letter-spacing: 4px;
          margin-bottom: 20px;
          font-size: 13px;
        }

        .hero {
          margin-bottom: 70px;
        }

        h1 {
          font-size: 72px;
          line-height: 1.08;
          margin: 0 0 28px;
          max-width: 950px;
        }

        h1 span {
          color: #d4af37;
        }

        .lead {
          max-width: 950px;
          color: rgba(255,255,255,.70);
          font-size: 20px;
          line-height: 1.9;
        }

        .section {
          border-top: 1px solid rgba(212,175,55,.18);
          padding: 42px 0;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 50px;
        }

        .section-title {
          color: #d4af37;
          font-size: 22px;
          margin: 0;
        }

        .section p {
          color: rgba(255,255,255,.66);
          line-height: 1.9;
          font-size: 16px;
          margin: 0 0 18px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .card {
          border: 1px solid rgba(255,255,255,.10);
          background: rgba(255,255,255,.035);
          border-radius: 22px;
          padding: 24px;
        }

        .card h3 {
          color: #d4af37;
          margin: 0 0 12px;
          font-size: 18px;
        }

        .card p {
          font-size: 14px;
          margin: 0;
          color: rgba(255,255,255,.55);
        }

        .principles {
          display: grid;
          gap: 14px;
        }

        .principle {
          border-left: 2px solid rgba(212,175,55,.55);
          padding-left: 18px;
        }

        .principle strong {
          color: white;
        }

        .footer {
          border-top: 1px solid rgba(212,175,55,.18);
          padding: 45px 0 10px;
          text-align: center;
        }

        .footer-logo {
          font-family: 'Cinzel', serif;
          color: #d4af37;
          font-size: 32px;
          letter-spacing: 8px;
          margin-bottom: 10px;
        }

        .tagline {
          color: rgba(255,255,255,.45);
          letter-spacing: 4px;
          font-size: 12px;
          margin-bottom: 22px;
        }

        .copyright {
          color: rgba(255,255,255,.35);
          font-size: 13px;
        }

        @media (max-width: 900px) {
          .container {
            padding: 28px;
          }

          h1 {
            font-size: 44px;
          }

          .lead {
            font-size: 17px;
          }

          .section {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .cards {
            grid-template-columns: 1fr;
          }

          .topbar {
            margin-bottom: 45px;
          }

          .logo {
            font-size: 28px;
          }
        }
      `}</style>

      <div className="container">
        <div className="topbar">
          <Link href="/" className="logo">
            MEYLOX
          </Link>

          <Link href="/" className="back">
            ← Geri Dön
          </Link>
        </div>

        <section className="hero">
          <div className="eyebrow">ABOUT MEYLOX</div>

          <h1>
            Global arkadaşlık, dil öğrenme ve kültür paylaşımı için
            <span> güvenli bir platform.</span>
          </h1>

          <p className="lead">
            Meylox, dünyanın farklı ülkelerinden insanları güvenli, saygılı ve
            anlamlı bir iletişim ortamında bir araya getirmek amacıyla geliştirilen
            global bir sosyal öğrenme ve bağlantı platformudur.
          </p>
        </section>

        <section className="section">
          <h2 className="section-title">Meylox Nedir?</h2>
          <div>
            <p>
              Meylox; kullanıcıların farklı kültürlerden insanlarla tanışmasını,
              dil pratiği yapmasını, kültürel deneyimler paylaşmasını ve güvenli
              bir global topluluğun parçası olmasını hedefleyen bir platformdur.
            </p>
            <p>
              Meylox bir dating uygulaması değildir. Platformun temel amacı
              arkadaşlık, öğrenme, kültür paylaşımı ve güvenli iletişimdir.
            </p>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Vizyonumuz</h2>
          <div>
            <p>
              Vizyonumuz, farklı ülkelerden insanların birbirlerini daha iyi
              anlayabildiği, kültürel sınırların azaldığı ve güvenli dijital
              iletişimin güçlendiği global bir topluluk oluşturmaktır.
            </p>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Misyonumuz</h2>
          <div>
            <p>
              Misyonumuz; dil öğrenimini, kültür paylaşımını ve uluslararası
              iletişimi destekleyen modern, erişilebilir ve güvenilir bir platform
              sunmaktır.
            </p>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Temel Değerlerimiz</h2>
          <div className="cards">
            <div className="card">
              <h3>Güvenlik</h3>
              <p>Kullanıcı güvenliği, platformun temel önceliklerinden biridir.</p>
            </div>

            <div className="card">
              <h3>Saygı</h3>
              <p>Topluluk içinde saygılı, temiz ve sorumlu iletişim beklenir.</p>
            </div>

            <div className="card">
              <h3>Kültürel Çeşitlilik</h3>
              <p>Farklı ülkelerden gelen kullanıcıların deneyimleri değerlidir.</p>
            </div>

            <div className="card">
              <h3>Öğrenme</h3>
              <p>Dil pratiği, bilgi paylaşımı ve kişisel gelişim desteklenir.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Güvenlik ve 18+</h2>
          <div className="principles">
            <p className="principle">
              <strong>18 yaş sınırı:</strong> Meylox yalnızca 18 yaş ve üzeri
              bireylere yöneliktir. 18 yaş altı kullanıcıların platforma kayıt
              olması yasaktır.
            </p>

            <p className="principle">
              <strong>Güvenli topluluk:</strong> Taciz, sahte hesap, dolandırıcılık,
              spam, uygunsuz içerik ve kötüye kullanım kabul edilmez.
            </p>

            <p className="principle">
              <strong>Moderasyon:</strong> Topluluk güvenliğini korumak amacıyla
              şikayet edilen veya kuralları ihlal eden hesaplar incelenebilir.
            </p>

            <p className="principle">
              <strong>Gizlilik:</strong> Kullanıcı verileri, Gizlilik Politikası
              kapsamında açıklanan esaslara göre işlenir.
            </p>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">Geleceğe Bakış</h2>
          <div>
            <p>
              Meylox, gelecekte daha fazla ülkeye ulaşmayı, gelişmiş dil öğrenme
              araçları sunmayı, güvenli iletişim teknolojilerini güçlendirmeyi ve
              kullanıcıların anlamlı global bağlantılar kurabileceği sürdürülebilir
              bir topluluk oluşturmayı hedeflemektedir.
            </p>
            <p>
              Platform; web, mobil uygulamalar, yapay zeka destekli çeviri,
              güvenlik sistemleri ve yeni topluluk özellikleriyle zaman içinde
              geliştirilebilir.
            </p>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-logo">MEYLOX</div>
          <div className="tagline">MEET • LEARN • CONNECT</div>
          <div className="copyright">
            © 2026 MEYLOX. All Rights Reserved.
          </div>
        </footer>
      </div>
    </main>
  );
}