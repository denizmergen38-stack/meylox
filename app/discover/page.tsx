import Link from "next/link";

export default function DiscoverPage() {
  return (
    <main className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600;700&display=swap');

        .page {
          min-height:100vh;
          background:
            radial-gradient(circle at 70% 30%, rgba(212,175,55,.16), transparent 35%),
            radial-gradient(circle at 25% 80%, rgba(37,99,235,.12), transparent 35%),
            #070604;
          color:white;
          font-family:'Poppins',sans-serif;
          overflow:hidden;
        }

        .nav {
          height:72px;
          padding:0 64px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          border-bottom:1px solid rgba(212,175,55,.15);
          background:rgba(7,6,4,.92);
        }

        .logo {
          font-family:'Cinzel',serif;
          font-size:22px;
          letter-spacing:.28em;
          font-weight:700;
          background:linear-gradient(135deg,#b98222,#fff0a8,#d4af37);
          -webkit-background-clip:text;
          color:transparent;
          text-decoration:none;
        }

        .back {
          text-decoration:none;
          color:rgba(255,255,255,.75);
          border:1px solid rgba(255,255,255,.14);
          padding:12px 20px;
          border-radius:12px;
          font-size:14px;
          font-weight:600;
        }

        .hero {
          min-height:calc(100vh - 72px);
          display:grid;
          grid-template-columns:40% 60%;
          gap:44px;
          align-items:center;
          padding:54px 64px;
        }

        .eyebrow {
          color:#d4af37;
          font-size:12px;
          letter-spacing:.36em;
          margin-bottom:22px;
          font-weight:700;
        }

        h1 {
          font-size:60px;
          line-height:1.06;
          margin:0 0 24px;
          letter-spacing:-.04em;
        }

        h1 span { color:#d4af37; }

        .lead {
          max-width:570px;
          color:rgba(255,255,255,.62);
          font-size:17px;
          line-height:1.9;
          margin-bottom:28px;
        }

        .note {
          max-width:560px;
          color:rgba(255,255,255,.42);
          font-size:14px;
          line-height:1.8;
          border-left:2px solid rgba(212,175,55,.45);
          padding-left:18px;
        }

        .panel {
          position:relative;
          height:620px;
        }

        .video {
          position:absolute;
          left:40px;
          right:40px;
          top:40px;
          height:260px;
          border-radius:34px;
          border:1px solid rgba(212,175,55,.25);
          background:
            linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,.25)),
            url("https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80");
          background-size:cover;
          background-position:center;
          box-shadow:0 30px 90px rgba(0,0,0,.45);
          overflow:hidden;
        }

        .video-content {
          position:absolute;
          inset:0;
          display:flex;
          align-items:center;
          justify-content:center;
          text-align:center;
        }

        .play {
          width:72px;
          height:72px;
          border-radius:50%;
          background:linear-gradient(135deg,#d4af37,#f8d875);
          color:#000;
          display:grid;
          place-items:center;
          font-size:28px;
          margin:0 auto 16px;
          box-shadow:0 0 50px rgba(212,175,55,.35);
          animation:pulse 2.2s infinite ease-in-out;
        }

        .video-title {
          font-size:24px;
          font-weight:800;
        }

        .video-sub {
          margin-top:6px;
          color:rgba(255,255,255,.62);
          font-size:14px;
        }

        .card {
          position:absolute;
          width:210px;
          min-height:155px;
          border-radius:26px;
          border:1px solid rgba(255,255,255,.14);
          background:rgba(0,0,0,.58);
          backdrop-filter:blur(18px);
          padding:18px;
          box-shadow:0 25px 70px rgba(0,0,0,.42);
          animation:float 5s ease-in-out infinite;
        }

        .card h3 {
          margin:10px 0 6px;
          font-size:16px;
          color:#d4af37;
        }

        .card p {
          margin:0;
          color:rgba(255,255,255,.55);
          font-size:12px;
          line-height:1.6;
        }

        .icon {
          width:44px;
          height:44px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:rgba(212,175,55,.12);
          border:1px solid rgba(212,175,55,.28);
          font-size:22px;
        }

        .c1 { left:0; bottom:92px; }
        .c2 { left:250px; bottom:28px; animation-delay:.5s; }
        .c3 { right:250px; bottom:92px; animation-delay:1s; }
        .c4 { right:0; bottom:28px; animation-delay:1.5s; }

        .bubble {
          position:absolute;
          border:1px solid rgba(255,255,255,.14);
          background:rgba(0,0,0,.68);
          color:white;
          padding:9px 14px;
          border-radius:999px;
          font-size:13px;
          backdrop-filter:blur(12px);
          box-shadow:0 20px 50px rgba(0,0,0,.35);
          animation:float 4.5s ease-in-out infinite;
        }

        .b1 { top:18px; left:10px; }
        .b2 { top:20px; right:20px; animation-delay:.6s; }
        .b3 { top:320px; left:80px; animation-delay:1.2s; }
        .b4 { top:330px; right:90px; animation-delay:1.8s; }

        .orb {
          position:absolute;
          width:7px;
          height:7px;
          border-radius:50%;
          background:#d4af37;
          box-shadow:0 0 22px rgba(212,175,55,.85);
          animation:pulse 2.5s infinite ease-in-out;
        }

        .o1 { left:8%; top:52%; }
        .o2 { right:12%; top:49%; animation-delay:.5s; }
        .o3 { left:48%; bottom:8%; animation-delay:1s; }

        @keyframes float {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-12px); }
        }

        @keyframes pulse {
          0%,100% { transform:scale(1); opacity:.75; }
          50% { transform:scale(1.08); opacity:1; }
        }

        @media(max-width:1000px){
          .nav{padding:0 24px;}
          .hero{grid-template-columns:1fr; padding:40px 24px;}
          h1{font-size:42px;}
          .panel{height:760px;}
          .video{left:0; right:0;}
          .card{width:calc(50% - 12px);}
          .c1{left:0; bottom:250px;}
          .c2{left:auto; right:0; bottom:250px;}
          .c3{left:0; right:auto; bottom:70px;}
          .c4{right:0; bottom:70px;}
        }
      `}</style>

      <nav className="nav">
        <Link href="/" className="logo">MEYLOX</Link>
        <Link href="/" className="back">← Geri Dön</Link>
      </nav>

      <section className="hero">
        <div>
          <div className="eyebrow">DISCOVER MEYLOX</div>

          <h1>
            Kültürleri keşfet,<br />
            insanlarla <span>bağ kur.</span>
          </h1>

          <p className="lead">
            Meylox; farklı ülkelerden insanların güvenli bir ortamda tanıştığı,
            dil pratiği yaptığı ve kültürlerini paylaştığı global bir topluluk alanıdır.
          </p>

          <p className="note">
            Burada amaç hızlı tüketilen bağlantılar değil; saygılı, güvenli ve gerçek iletişimdir.
            Yeni insanları keşfet, farklı yaşamları tanı ve dünyaya daha geniş bir pencereden bak.
          </p>
        </div>

        <div className="panel">
          <div className="bubble b1">🇹🇷 Merhaba</div>
          <div className="bubble b2">🇺🇸 Hello</div>
          <div className="bubble b3">🇫🇷 Salut</div>
          <div className="bubble b4">🇯🇵 こんにちは</div>

          <span className="orb o1"></span>
          <span className="orb o2"></span>
          <span className="orb o3"></span>

          <div className="video">
            <div className="video-content">
              <div>
                <div className="play">▶</div>
                <div className="video-title">Meylox Tanıtım Videosu</div>
                <div className="video-sub">Global keşif hikayesi yakında burada olacak.</div>
              </div>
            </div>
          </div>

          <div className="card c1">
            <div className="icon">📱</div>
            <h3>Telefonla Sohbet</h3>
            <p>Koltukta, yolda veya kahve molasında yeni insanlarla bağ kur.</p>
          </div>

          <div className="card c2">
            <div className="icon">💻</div>
            <h3>PC Başında</h3>
            <p>Masa başında daha uzun sohbetler ve dil pratiği yap.</p>
          </div>

          <div className="card c3">
            <div className="icon">🌍</div>
            <h3>Kültür Değişimi</h3>
            <p>Farklı ülkelerden yaşam tarzlarını ve bakış açılarını öğren.</p>
          </div>

          <div className="card c4">
            <div className="icon">🤝</div>
            <h3>Güvenli Bağ</h3>
            <p>Saygılı, temiz ve güvenli bir toplulukta iletişim kur.</p>
          </div>
        </div>
      </section>
    </main>
  );
}