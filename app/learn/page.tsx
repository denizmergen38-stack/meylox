import Link from "next/link";

export default function LearnPage() {
  return (
    <main className="learn-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600;700&display=swap');

        .learn-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at 72% 35%, rgba(212,175,55,.15), transparent 34%),
            radial-gradient(circle at 22% 78%, rgba(37,99,235,.10), transparent 34%),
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
          margin: 0;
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
            radial-gradient(circle at center, rgba(212,175,55,.15), transparent 70%),
            rgba(255,255,255,.02);
          box-shadow: 0 0 100px rgba(212,175,55,.08);
        }

        .video {
          position: absolute;
          top: 30px;
          left: 30px;
          right: 30px;
          height: 220px;
          border-radius: 24px;
          background: linear-gradient(135deg,#151515,#080808);
          border: 1px solid rgba(212,175,55,.2);
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          box-shadow: 0 25px 70px rgba(0,0,0,.35);
        }

        .play {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: linear-gradient(135deg,#d4af37,#f8d875);
          color: #000;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 38px;
          animation: pulse 2.2s ease-in-out infinite;
          box-shadow: 0 0 45px rgba(212,175,55,.28);
        }

        .video h3 {
          margin: 18px 0 8px;
        }

        .video p {
          margin: 0;
          color: rgba(255,255,255,.6);
        }

        .card {
          position: absolute;
          width: 220px;
          padding: 25px;
          border-radius: 22px;
          background: #090909;
          border: 1px solid rgba(255,255,255,.1);
          box-shadow: 0 24px 60px rgba(0,0,0,.35);
        }

        .card h3 {
          color: #d4af37;
          margin: 0 0 10px;
        }

        .card p {
          color: #aaa;
          margin: 0;
          line-height: 1.6;
        }

        .card-one {
          top: 320px;
          left: 40px;
          animation: floatOne 4.2s ease-in-out infinite;
        }

        .card-two {
          top: 390px;
          right: 40px;
          animation: floatTwo 5s ease-in-out infinite;
        }

        .card-three {
          bottom: 40px;
          left: 50%;
          width: 280px;
          text-align: center;
          animation: floatThree 3.8s ease-in-out infinite;
        }

        @keyframes floatOne {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes floatTwo {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes floatThree {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-8px); }
        }

        @keyframes pulse {
          0%,100% { transform: scale(1); opacity: .88; }
          50% { transform: scale(1.08); opacity: 1; }
        }

        @media (max-width: 1000px) {
          .learn-page {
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
            height: 680px;
          }

          .card {
            width: auto;
          }

          .card-one {
            left: 24px;
            right: 24px;
            top: 300px;
          }

          .card-two {
            left: 24px;
            right: 24px;
            top: 430px;
          }

          .card-three {
            left: 24px;
            right: 24px;
            bottom: 30px;
            transform: none;
          }

          @keyframes floatThree {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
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
            <p className="eyebrow">LEARN</p>

            <h1>
              Öğren,
              <br />
              geliş ve
              <br />
              <span>dünyayı tanı.</span>
            </h1>

            <p className="lead">
              Meylox sayesinde farklı ülkelerden insanlarla konuşarak dil pratiği
              yapabilir, kültürleri öğrenebilir ve yeni bilgiler keşfedebilirsin.
            </p>

            <div className="note">
              Dil öğrenmek yalnızca kelime ezberlemek değildir. İnsanları tanımak,
              kültürleri anlamak ve dünyaya farklı pencerelerden bakabilmektir.
            </div>
          </div>

          <div className="panel">
            <div className="video">
              <div className="play">▶</div>

              <h3>Dil Öğrenme Videosu</h3>

              <p>Tanıtım videosu burada olacak.</p>
            </div>

            <div className="card card-one">
              <h3>🌍 Dil Pratiği</h3>
              <p>Gerçek insanlarla konuşarak öğren.</p>
            </div>

            <div className="card card-two">
              <h3>📚 Kültür Öğren</h3>
              <p>Dünyanın farklı yaşam tarzlarını keşfet.</p>
            </div>

            <div className="card card-three">
              <h3>🚀 Kendini Geliştir</h3>
              <p>Bilgi paylaş, öğren ve geliş.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}