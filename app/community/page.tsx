import Link from "next/link";

export default function CommunityPage() {
  return (
    <main className="community-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600;700&display=swap');

        .community-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at 72% 35%, rgba(212,175,55,.15), transparent 34%),
            radial-gradient(circle at 20% 80%, rgba(37,99,235,.10), transparent 35%),
            #050505;
          color: white;
          font-family: 'Poppins', sans-serif;
          overflow: hidden;
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 40px;
        }

        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 60px;
        }

        .logo {
          color: #d4af37;
          text-decoration: none;
          font-family: 'Cinzel', serif;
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
          transition: .25s;
        }

        .back:hover {
          border-color: rgba(212,175,55,.45);
          background: rgba(212,175,55,.06);
        }

        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .eyebrow {
          color: #d4af37;
          letter-spacing: 4px;
          margin-bottom: 20px;
        }

        h1 {
          font-size: 72px;
          line-height: 1.1;
          margin: 0 0 25px;
        }

        h1 span {
          color: #d4af37;
        }

        .lead {
          color: rgba(255,255,255,.75);
          font-size: 22px;
          line-height: 1.8;
          max-width: 650px;
        }

        .note {
          border-left: 2px solid #d4af37;
          padding-left: 18px;
          margin-top: 40px;
          color: rgba(255,255,255,.55);
          line-height: 1.8;
          max-width: 620px;
        }

        .panel {
          position: relative;
          height: 650px;
          border: 1px solid rgba(212,175,55,.15);
          border-radius: 30px;
          background:
            radial-gradient(circle at center, rgba(212,175,55,.12), transparent 70%),
            rgba(255,255,255,.02);
          box-shadow: 0 0 100px rgba(212,175,55,.08);
        }

        .center {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 260px;
          height: 260px;
          border-radius: 50%;
          border: 1px solid rgba(212,175,55,.25);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: rgba(0,0,0,.35);
          backdrop-filter: blur(15px);
          box-shadow: 0 0 60px rgba(212,175,55,.12);
        }

        .center-icon {
          font-size: 64px;
          margin-bottom: 10px;
        }

        .center h2 {
          color: #d4af37;
          margin: 0;
        }

        .center p {
          color: rgba(255,255,255,.6);
          text-align: center;
          margin-top: 10px;
          font-size: 14px;
          padding: 0 20px;
        }

        .card {
          position: absolute;
          width: 180px;
          padding: 18px;
          border-radius: 22px;
          background: #090909;
          border: 1px solid rgba(255,255,255,.1);
          text-align: center;
          box-shadow: 0 20px 60px rgba(0,0,0,.35);
        }

        .card h3 {
          color: #d4af37;
          margin: 0 0 8px;
          font-size: 16px;
        }

        .card p {
          margin: 0;
          color: #aaa;
          font-size: 12px;
          line-height: 1.5;
        }

        .c1 {
          top: 70px;
          left: 50px;
          animation: float1 4s ease-in-out infinite;
        }

        .c2 {
          top: 90px;
          right: 50px;
          animation: float2 5s ease-in-out infinite;
        }

        .c3 {
          bottom: 100px;
          left: 70px;
          animation: float3 4.5s ease-in-out infinite;
        }

        .c4 {
          bottom: 120px;
          right: 70px;
          animation: float4 5.5s ease-in-out infinite;
        }

        .c5 {
          left: 50%;
          top: 40px;
          transform: translateX(-50%);
          animation: float5 5s ease-in-out infinite;
        }

        .c6 {
          left: 50%;
          bottom: 40px;
          transform: translateX(-50%);
          animation: float6 4.8s ease-in-out infinite;
        }

        @keyframes float1 {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes float2 {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes float3 {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes float4 {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
        }

        @keyframes float5 {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }

        @keyframes float6 {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }

        .footer-text {
          position: absolute;
          left: 50%;
          top: 68%;
          transform: translateX(-50%);
          text-align: center;
        }

        .footer-text h3 {
          color: #d4af37;
          margin-bottom: 10px;
        }

        .footer-text p {
          color: rgba(255,255,255,.55);
          margin: 0;
        }

        @media (max-width: 1000px) {
          .community-page {
            overflow: auto;
          }

          .container {
            padding: 28px;
          }

          .hero {
            grid-template-columns: 1fr;
          }

          h1 {
            font-size: 46px;
          }

          .lead {
            font-size: 18px;
          }

          .panel {
            height: 900px;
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
          <div>
            <p className="eyebrow">COMMUNITY</p>

            <h1>
              Birlikte büyü.
              <br />
              Birlikte öğren.
              <br />
              <span>Birlikte bağlan.</span>
            </h1>

            <p className="lead">
              Meylox dünyanın farklı ülkelerinden insanların güvenli,
              saygılı ve pozitif bir ortamda buluştuğu global bir topluluktur.
            </p>

            <div className="note">
              Topluluğumuzun temelinde saygı, kültür paylaşımı,
              öğrenme isteği ve gerçek iletişim bulunur.
            </div>
          </div>

          <div className="panel">
            <div className="card c1">
              <h3>🇹🇷 Türkiye</h3>
              <p>Yeni arkadaşlıklar ve kültürel paylaşım.</p>
            </div>

            <div className="card c2">
              <h3>🇩🇪 Deutschland</h3>
              <p>Sprachaustausch und globale Kommunikation.</p>
            </div>

            <div className="card c3">
              <h3>🇫🇷 France</h3>
              <p>Partage culturel et nouvelles connexions.</p>
            </div>

            <div className="card c4">
              <h3>🇯🇵 日本</h3>
              <p>新しい視点と文化交流。</p>
            </div>

            <div className="card c5">
              <h3>🤝 Respect</h3>
              <p>Respect and trust.</p>
            </div>

            <div className="card c6">
              <h3>🌍 Culture</h3>
              <p>Cultural exchange.</p>
            </div>

            <div className="center">
              <div className="center-icon">🌍</div>
              <h2>Global Community</h2>
              <p>People from all around the world.</p>
            </div>

            <div className="footer-text">
              <h3>MEET • LEARN • CONNECT</h3>
              <p>
                Make friends. Discover cultures. Open yourself to the world.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}