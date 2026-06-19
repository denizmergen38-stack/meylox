import Link from "next/link";

const notifications = [
  { icon: "💬", title: "Yeni mesaj", text: "Ana sana yeni bir mesaj gönderdi.", time: "2 dk önce", type: "Mesaj", status: "Yeni" },
  { icon: "🤝", title: "Arkadaşlık isteği", text: "Sofia seninle bağlantı kurmak istiyor.", time: "12 dk önce", type: "Arkadaş", status: "Yeni" },
  { icon: "👁️", title: "Profil ziyareti", text: "Yuki profilini görüntüledi.", time: "1 saat önce", type: "Profil", status: "Okundu" },
  { icon: "📷", title: "Fotoğraf beğenisi", text: "Lina profil fotoğrafını beğendi.", time: "3 saat önce", type: "Fotoğraf", status: "Okundu" },
  { icon: "🛡️", title: "Güvenlik bildirimi", text: "Meylox hesabın güvenli görünüyor. 18+ kontrol aktif.", time: "Bugün", type: "Güvenlik", status: "Sistem" },
  { icon: "🌍", title: "Yeni eşleşen dil partneri", text: "Kenji Türkçe öğrenmek istiyor. Ortak dil hedefiniz var.", time: "Dün", type: "Dil", status: "Öneri" },
];

export default function NotificationsPage() {
  return (
    <main className="page">
      <style>{`
        *{box-sizing:border-box} body{margin:0}
        .page{min-height:100vh;padding:24px;color:white;font-family:Arial,sans-serif;background:radial-gradient(circle at 20% 0%,rgba(216,180,106,.20),transparent 30%),radial-gradient(circle at 80% 20%,rgba(216,180,106,.10),transparent 28%),linear-gradient(180deg,#080808,#000);position:relative;overflow-x:hidden;}
        .tree{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;font-size:360px;color:rgba(216,180,106,.04);pointer-events:none;z-index:0;font-weight:900;}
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
        .notification{display:grid;grid-template-columns:58px 1fr 170px;gap:14px;align-items:center;border:1px solid #252525;border-radius:24px;padding:14px;margin-bottom:12px;background:linear-gradient(135deg,rgba(216,180,106,.08),rgba(12,12,12,.94));}
        .icon{width:52px;height:52px;border-radius:18px;background:linear-gradient(135deg,#f7dc92,#8d671f);color:#000;display:flex;align-items:center;justify-content:center;font-size:22px;}
        .meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}
        .pill{border:1px solid #252525;background:#101010;border-radius:999px;padding:7px 10px;color:#ddd;font-size:13px}
        .new{color:#32d583;border-color:rgba(50,213,131,.35);}
        .actions{display:grid;gap:8px}
        .btn{text-align:center;text-decoration:none;border-radius:15px;padding:11px;font-weight:900;border:0;cursor:pointer;}
        .primary{background:linear-gradient(135deg,#f3d58d,#c99a39);color:#000}
        .secondary{background:#111;border:1px solid rgba(216,180,106,.28);color:#d8b46a}
        .sideBox{border:1px solid #252525;border-radius:22px;padding:15px;background:#101010;margin-bottom:13px}
        .mini{display:flex;align-items:center;gap:11px;margin-top:13px}
        .miniIcon{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#f7dc92,#8d671f);color:#000;display:flex;align-items:center;justify-content:center;font-weight:900;}
        @media(max-width:1050px){.layout{grid-template-columns:1fr}.notification{grid-template-columns:52px 1fr}.actions{grid-column:1/3}.stats{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:650px){.stats{grid-template-columns:1fr}.toolbar{flex-direction:column}.top{flex-direction:column;align-items:flex-start;gap:14px}.tree{font-size:230px}}
      `}</style>

      <div className="tree">☬</div>

      <section className="top">
        <div>
          <Link href="/dashboard" className="back">← Dashboard</Link>
          <h1>Bildirimler</h1>
          <p className="muted">Mesajlar, arkadaşlık istekleri, profil ziyaretleri ve güvenlik uyarıları burada görünür.</p>
        </div>
        <div className="badge">MEYLOX NOTIFICATIONS</div>
      </section>

      <section className="stats">
        <div className="stat"><strong>12</strong><p className="muted">Toplam bildirim</p></div>
        <div className="stat"><strong>3</strong><p className="muted">Yeni bildirim</p></div>
        <div className="stat"><strong>5</strong><p className="muted">Profil hareketi</p></div>
        <div className="stat"><strong>1</strong><p className="muted">Güvenlik uyarısı</p></div>
      </section>

      <section className="layout">
        <section className="panel">
          <h2>Bildirim Akışı</h2>
          <p className="muted">Şimdilik örnek veri. Supabase bağlanınca gerçek bildirimler otomatik gelecek.</p>

          <div className="toolbar">
            <input className="search" placeholder="Bildirimlerde ara..." />
            <button className="filter">Yeni</button>
            <button className="filter">Mesaj</button>
            <button className="filter">Güvenlik</button>
          </div>

          {notifications.slice(0, 3).map((n) => (
            <div className="notification" key={n.title}>
              <div className="icon">{n.icon}</div>
              <div>
                <h3>{n.title}</h3>
                <p className="muted">{n.text}</p>
                <div className="meta">
                  <span className="pill">{n.type}</span>
                  <span className={`pill ${n.status === "Yeni" ? "new" : ""}`}>{n.status}</span>
                  <span className="pill">{n.time}</span>
                </div>
              </div>
              <div className="actions">
                <Link href={n.type === "Mesaj" ? "/messages" : "/profile"} className="btn primary">Aç</Link>
                <button className="btn secondary">Okundu Yap</button>
              </div>
            </div>
          ))}

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI • 728x90 / sponsor banner</div>
          */}

          {notifications.slice(3).map((n) => (
            <div className="notification" key={n.title}>
              <div className="icon">{n.icon}</div>
              <div>
                <h3>{n.title}</h3>
                <p className="muted">{n.text}</p>
                <div className="meta">
                  <span className="pill">{n.type}</span>
                  <span className={`pill ${n.status === "Yeni" ? "new" : ""}`}>{n.status}</span>
                  <span className="pill">{n.time}</span>
                </div>
              </div>
              <div className="actions">
                <Link href={n.type === "Mesaj" ? "/messages" : "/profile"} className="btn primary">Aç</Link>
                <button className="btn secondary">Okundu Yap</button>
              </div>
            </div>
          ))}
        </section>

        <aside className="panel">
          <div className="sideBox">
            <h3>Hızlı Özet</h3>
            <div className="mini"><div className="miniIcon">💬</div><div><b>2 yeni mesaj</b><p className="muted">Ana ve Yuki</p></div></div>
            <div className="mini"><div className="miniIcon">🤝</div><div><b>3 istek</b><p className="muted">Bağlantı bekliyor</p></div></div>
            <div className="mini"><div className="miniIcon">👁️</div><div><b>5 ziyaret</b><p className="muted">Profil hareketi</p></div></div>
          </div>

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI<br />300x250</div>
          */}

          <div className="sideBox">
            <h3>Bildirim Ayarları</h3>
            <p className="muted">Mesaj geldi, profil ziyaret edildi, fotoğraf beğenildi ve arkadaşlık isteği bildirimleri ileride buradan yönetilecek.</p>
          </div>

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI<br />300x600</div>
          */}

          <div className="sideBox">
            <h3>Güvenlik Notu</h3>
            <p className="muted">Şüpheli hareket, spam, fake hesap veya +18 içerik durumlarında sistem bildirimi burada görünür.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}