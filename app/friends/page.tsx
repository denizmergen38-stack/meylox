import Link from "next/link";

const friends = [
  { a: "A", name: "Ana", user: "@ana.world", country: "🇪🇸 İspanya", city: "Madrid", speaks: "İspanyolca", learns: "İngilizce", status: "Çevrimiçi" },
  { a: "Y", name: "Yuki", user: "@yuki.jp", country: "🇯🇵 Japonya", city: "Tokyo", speaks: "Japonca", learns: "Türkçe", status: "Çevrimiçi" },
  { a: "L", name: "Lina", user: "@lina.global", country: "🇩🇪 Almanya", city: "Berlin", speaks: "Almanca", learns: "İngilizce", status: "Uzakta" },
  { a: "M", name: "Maria", user: "@maria.connect", country: "🇧🇷 Brezilya", city: "São Paulo", speaks: "Portekizce", learns: "İspanyolca", status: "Son görülme: Dün" },
  { a: "S", name: "Sofia", user: "@sofia.it", country: "🇮🇹 İtalya", city: "Roma", speaks: "İtalyanca", learns: "İngilizce", status: "Yeni bağlantı" },
];

export default function FriendsPage() {
  return (
    <main className="page">
      <style>{`
        *{box-sizing:border-box} body{margin:0}
        .page{min-height:100vh;padding:24px;color:white;font-family:Arial,sans-serif;position:relative;overflow-x:hidden;background:radial-gradient(circle at 20% 0%,rgba(216,180,106,.20),transparent 30%),linear-gradient(180deg,#080808,#000);}
        .tree{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;font-size:360px;color:rgba(216,180,106,.045);pointer-events:none;z-index:0;font-weight:900;}
        .top,.stats,.layout{position:relative;z-index:1}
        .top{border:1px solid rgba(216,180,106,.28);border-radius:32px;padding:26px;margin-bottom:20px;background:linear-gradient(135deg,rgba(12,12,12,.94),rgba(35,24,8,.65));display:flex;justify-content:space-between;align-items:center;}
        .back{color:#d8b46a;text-decoration:none;font-size:14px}
        h1{margin:10px 0 8px;font-size:38px} h2,h3,p{margin:0}
        .muted{color:#aaa;font-size:14px;line-height:1.5}.gold{color:#d8b46a}
        .badge{border:1px solid #d8b46a;color:#f3d58d;border-radius:999px;padding:10px 16px;font-weight:900;font-size:13px}
        .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:18px}
        .stat{border:1px solid rgba(216,180,106,.18);border-radius:22px;padding:16px;background:rgba(8,8,8,.78)}
        .stat strong{display:block;color:#f3d58d;font-size:28px}
        .layout{display:grid;grid-template-columns:1fr 320px;gap:18px}
        .panel{border:1px solid rgba(216,180,106,.18);border-radius:28px;background:rgba(8,8,8,.82);padding:18px}
        .toolbar{display:flex;gap:10px;margin:16px 0}
        .search{flex:1;padding:14px;border-radius:16px;border:1px solid rgba(216,180,106,.25);background:#101010;color:white;outline:none}
        .filter{padding:0 15px;border-radius:16px;border:1px solid rgba(216,180,106,.25);background:#111;color:#d8b46a;font-weight:900}
        .friend{display:grid;grid-template-columns:64px 1fr 220px;gap:14px;align-items:center;border:1px solid #252525;border-radius:24px;padding:14px;margin-bottom:12px;background:linear-gradient(135deg,rgba(216,180,106,.08),rgba(12,12,12,.94));}
        .avatar,.miniAvatar{border-radius:50%;background:linear-gradient(135deg,#f7dc92,#8d671f);color:#000;display:flex;align-items:center;justify-content:center;font-weight:900;flex-shrink:0;}
        .avatar{width:54px;height:54px;font-size:20px}.miniAvatar{width:40px;height:40px}
        .info{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}
        .pill{border:1px solid #252525;background:#101010;border-radius:999px;padding:7px 10px;color:#ddd;font-size:13px}
        .status{color:#32d583;font-size:13px;margin-top:5px}
        .actions{display:grid;gap:8px}
        .btn{text-align:center;text-decoration:none;border-radius:15px;padding:11px;font-weight:900}
        .primary{background:linear-gradient(135deg,#f3d58d,#c99a39);color:#000}
        .secondary{background:#111;border:1px solid rgba(216,180,106,.28);color:#d8b46a}
        .sideBox{border:1px solid #252525;border-radius:22px;padding:15px;background:#101010;margin-bottom:13px}
        .miniFriend{display:flex;align-items:center;gap:11px;margin-top:13px}
        @media(max-width:1050px){.layout{grid-template-columns:1fr}.friend{grid-template-columns:54px 1fr}.actions{grid-column:1/3}.stats{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:650px){.stats{grid-template-columns:1fr}.toolbar{flex-direction:column}.top{flex-direction:column;align-items:flex-start;gap:14px}.tree{font-size:230px}}
      `}</style>

      <div className="tree">☬</div>

      <section className="top">
        <div>
          <Link href="/dashboard" className="back">← Dashboard</Link>
          <h1>Arkadaşlar</h1>
          <p className="muted">Global bağlantılarını, dil partnerlerini ve güvenli sosyal çevreni yönet.</p>
        </div>
        <div className="badge">MEYLOX FRIENDS</div>
      </section>

      <section className="stats">
        <div className="stat"><strong>24</strong><p className="muted">Toplam arkadaş</p></div>
        <div className="stat"><strong>7</strong><p className="muted">Çevrimiçi</p></div>
        <div className="stat"><strong>5</strong><p className="muted">Dil partneri</p></div>
        <div className="stat"><strong>3</strong><p className="muted">Yeni istek</p></div>
      </section>

      <section className="layout">
        <section className="panel">
          <h2>Arkadaş Listesi</h2>
          <p className="muted">Global bağlantıların burada listeleniyor.</p>

          <div className="toolbar">
            <input className="search" placeholder="Arkadaşlarda ara..." />
            <button className="filter">Online</button>
            <button className="filter">Ülke</button>
            <button className="filter">Dil</button>
          </div>

          {friends.slice(0, 3).map((f) => (
            <div className="friend" key={f.user}>
              <div className="avatar">{f.a}</div>
              <div>
                <h3>{f.name} <span className="gold">{f.user}</span></h3>
                <p className="status">{f.status}</p>
                <div className="info">
                  <span className="pill">{f.country}</span>
                  <span className="pill">📍 {f.city}</span>
                  <span className="pill">🗣 {f.speaks}</span>
                  <span className="pill">📚 {f.learns} öğreniyor</span>
                </div>
              </div>
              <div className="actions">
                <Link href="/messages" className="btn primary">Mesaj Gönder</Link>
                <Link href="/profile" className="btn secondary">Profili Gör</Link>
              </div>
            </div>
          ))}

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI • 728x90 / sponsor banner</div>
          */}

          {friends.slice(3).map((f) => (
            <div className="friend" key={f.user}>
              <div className="avatar">{f.a}</div>
              <div>
                <h3>{f.name} <span className="gold">{f.user}</span></h3>
                <p className="status">{f.status}</p>
                <div className="info">
                  <span className="pill">{f.country}</span>
                  <span className="pill">📍 {f.city}</span>
                  <span className="pill">🗣 {f.speaks}</span>
                  <span className="pill">📚 {f.learns} öğreniyor</span>
                </div>
              </div>
              <div className="actions">
                <Link href="/messages" className="btn primary">Mesaj Gönder</Link>
                <Link href="/profile" className="btn secondary">Profili Gör</Link>
              </div>
            </div>
          ))}
        </section>

        <aside className="panel">
          <div className="sideBox">
            <h3>Yeni İstekler</h3>
            <div className="miniFriend"><div className="miniAvatar">S</div><div><b>Sofia</b><p className="muted">İtalya • İngilizce</p></div></div>
            <div className="miniFriend"><div className="miniAvatar">K</div><div><b>Kenji</b><p className="muted">Japonya • Türkçe</p></div></div>
          </div>

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI<br />300x250</div>
          */}

          <div className="sideBox">
            <h3>Online Arkadaşlar</h3>
            <div className="miniFriend"><div className="miniAvatar">A</div><div><b>Ana</b><p className="gold">Çevrimiçi</p></div></div>
            <div className="miniFriend"><div className="miniAvatar">Y</div><div><b>Yuki</b><p className="gold">Çevrimiçi</p></div></div>
          </div>

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI<br />300x600</div>
          */}

          <div className="sideBox">
            <h3>Güvenlik Notu</h3>
            <p className="muted">Meylox arkadaşlık, dil öğrenme ve kültür paylaşımı içindir. Taciz, spam, fake hesap ve +18 içerik yasaktır.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}