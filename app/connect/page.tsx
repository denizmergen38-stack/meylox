import Link from "next/link";

export default function ConnectPage() {
  return (
    <main className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600;700&display=swap');

        .page{
          min-height:100vh;
          background:
            radial-gradient(circle at 75% 35%, rgba(212,175,55,.16), transparent 35%),
            radial-gradient(circle at 20% 80%, rgba(37,99,235,.10), transparent 35%),
            #070604;
          color:white;
          font-family:'Poppins',sans-serif;
          overflow:hidden;
        }

        .nav{
          height:72px;
          padding:0 64px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          border-bottom:1px solid rgba(212,175,55,.15);
        }

        .logo{
          font-family:'Cinzel',serif;
          font-size:22px;
          letter-spacing:.28em;
          font-weight:700;
          background:linear-gradient(135deg,#b98222,#fff0a8,#d4af37);
          -webkit-background-clip:text;
          color:transparent;
          text-decoration:none;
        }

        .back{
          text-decoration:none;
          color:rgba(255,255,255,.75);
          border:1px solid rgba(255,255,255,.14);
          padding:12px 20px;
          border-radius:12px;
        }

        .hero{
          min-height:calc(100vh - 72px);
          display:grid;
          grid-template-columns:40% 60%;
          align-items:center;
          gap:50px;
          padding:60px;
        }

        .eyebrow{
          color:#d4af37;
          letter-spacing:.35em;
          font-size:12px;
          margin-bottom:20px;
        }

        h1{
          font-size:60px;
          line-height:1.05;
          margin:0 0 24px;
        }

        h1 span{
          color:#d4af37;
        }

        .lead{
          color:rgba(255,255,255,.65);
          line-height:1.9;
          font-size:17px;
          margin-bottom:30px;
        }

        .note{
          color:rgba(255,255,255,.45);
          border-left:2px solid rgba(212,175,55,.4);
          padding-left:18px;
          line-height:1.8;
          font-size:14px;
        }

        .panel{
          position:relative;
          height:620px;
        }

        .video{
          position:absolute;
          left:40px;
          right:40px;
          top:40px;
          height:240px;
          border-radius:30px;
          border:1px solid rgba(212,175,55,.25);
          background:
            linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,.25)),
            url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80");
          background-size:cover;
          background-position:center;
          display:flex;
          align-items:center;
          justify-content:center;
          text-align:center;
          box-shadow:0 30px 90px rgba(0,0,0,.45);
        }

        .play{
          width:70px;
          height:70px;
          border-radius:50%;
          background:linear-gradient(135deg,#d4af37,#f8d875);
          color:#000;
          display:grid;
          place-items:center;
          font-size:28px;
          margin:0 auto 16px;
          animation:pulse 2.2s ease-in-out infinite;
          box-shadow:0 0 45px rgba(212,175,55,.35);
        }

        .video-title{
          font-size:24px;
          font-weight:800;
        }

        .video-sub{
          margin-top:6px;
          color:rgba(255,255,255,.65);
        }

        .chat{
          position:absolute;
          padding:10px 14px;
          border-radius:999px;
          background:rgba(0,0,0,.7);
          border:1px solid rgba(255,255,255,.15);
          backdrop-filter:blur(12px);
          font-size:13px;
          box-shadow:0 20px 50px rgba(0,0,0,.35);
        }

        .m1{left:20px;top:20px; animation:float1 4s ease-in-out infinite;}
        .m2{right:20px;top:25px; animation:float2 5s ease-in-out infinite;}
        .m3{left:80px;top:300px; animation:float3 4.5s ease-in-out infinite;}
        .m4{right:90px;top:320px; animation:float4 5.5s ease-in-out infinite;}

        .card{
          position:absolute;
          width:220px;
          min-height:150px;
          padding:18px;
          border-radius:24px;
          background:rgba(0,0,0,.55);
          border:1px solid rgba(255,255,255,.14);
          backdrop-filter:blur(16px);
          box-shadow:0 24px 60px rgba(0,0,0,.35);
        }

        .card h3{
          margin:12px 0 8px;
          color:#d4af37;
          font-size:17px;
        }

        .card p{
          margin:0;
          color:rgba(255,255,255,.55);
          font-size:13px;
          line-height:1.7;
        }

        .icon{
          font-size:28px;
        }

        .c1{left:0;bottom:80px; animation:float1 4.2s ease-in-out infinite;}
        .c2{left:250px;bottom:20px; animation:float2 5s ease-in-out infinite;}
        .c3{right:250px;bottom:80px; animation:float3 4.6s ease-in-out infinite;}
        .c4{right:0;bottom:20px; animation:float4 5.4s ease-in-out infinite;}

        @keyframes float1 {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-10px); }
        }

        @keyframes float2 {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-15px); }
        }

        @keyframes float3 {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-12px); }
        }

        @keyframes float4 {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-18px); }
        }

        @keyframes pulse {
          0%,100% { transform:scale(1); opacity:.88; }
          50% { transform:scale(1.08); opacity:1; }
        }

        @media(max-width:1000px){
          .page{overflow:auto;}
          .nav{padding:0 24px;}
          .hero{
            grid-template-columns:1fr;
            padding:40px 24px;
          }

          h1{
            font-size:42px;
          }

          .panel{
            height:760px;
          }

          .card{
            width:calc(50% - 12px);
          }

          .c1{left:0;bottom:250px;}
          .c2{right:0;left:auto;bottom:250px;}
          .c3{left:0;right:auto;bottom:70px;}
          .c4{right:0;bottom:70px;}
        }
      `}</style>

      <nav className="nav">
        <Link href="/" className="logo">MEYLOX</Link>
        <Link href="/" className="back">← Geri Dön</Link>
      </nav>

      <section className="hero">
        <div>
          <div className="eyebrow">CONNECT</div>

          <h1>
            İnsanlarla bağ kur.<br />
            <span>Sınırlarla değil.</span>
          </h1>

          <p className="lead">
            Meylox; dünyanın dört bir yanındaki insanlarla güvenli şekilde
            iletişim kurmanı sağlar. Yeni arkadaşlıklar edin, farklı kültürleri
            keşfet ve dil pratiği yap.
          </p>

          <p className="note">
            Gerçek insanlar. Gerçek sohbetler. Gerçek bağlantılar.
          </p>
        </div>

        <div className="panel">
          <div className="chat m1">🇹🇷 Merhaba!</div>
          <div className="chat m2">🇺🇸 Hello!</div>
          <div className="chat m3">🇫🇷 Nice to meet you!</div>
          <div className="chat m4">🇩🇪 Wie geht's?</div>

          <div className="video">
            <div>
              <div className="play">▶</div>
              <div className="video-title">Meylox Chat Experience</div>
              <div className="video-sub">Global sohbet deneyimi yakında burada.</div>
            </div>
          </div>

          <div className="card c1">
            <div className="icon">💬</div>
            <h3>Anlık Mesajlaşma</h3>
            <p>Dünyanın her yerinden insanlarla kolayca iletişim kur.</p>
          </div>

          <div className="card c2">
            <div className="icon">🌎</div>
            <h3>Global İletişim</h3>
            <p>Farklı ülkelerden insanlarla tanış ve kültürleri keşfet.</p>
          </div>

          <div className="card c3">
            <div className="icon">🛡️</div>
            <h3>Güvenli Sohbet</h3>
            <p>Temiz ve saygılı topluluk kurallarıyla iletişim kur.</p>
          </div>

          <div className="card c4">
            <div className="icon">🤝</div>
            <h3>Gerçek İnsanlar</h3>
            <p>Sahte profillere karşı güvenlik önlemleriyle bağ kur.</p>
          </div>
        </div>
      </section>
    </main>
  );
}