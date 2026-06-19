import Link from "next/link";

const users = [
  { avatar: "A", name: "Ana", username: "@ana.world", country: "🇪🇸 İspanya", age: "24", gender: "Female", speaks: "İspanyolca", learns: "İngilizce", status: "Çevrimiçi", match: "Mükemmel Dil Eşleşmesi" },
  { avatar: "Y", name: "Yuki", username: "@yuki.jp", country: "🇯🇵 Japonya", age: "27", gender: "Female", speaks: "Japonca", learns: "Türkçe", status: "Çevrimiçi", match: "Türkçe öğrenmek istiyor" },
  { avatar: "K", name: "Kenji", username: "@kenji.global", country: "🇯🇵 Japonya", age: "29", gender: "Male", speaks: "Japonca", learns: "Türkçe", status: "Yeni üye", match: "Mükemmel Dil Eşleşmesi" },
  { avatar: "L", name: "Lina", username: "@lina.de", country: "🇩🇪 Almanya", age: "25", gender: "Female", speaks: "Almanca", learns: "İngilizce", status: "Uzakta", match: "Kültür paylaşımı" },
];

export default function SearchPage() {
  return (
    <main className="page">
      <style>{`
        *{box-sizing:border-box} body{margin:0}
        .page{min-height:100vh;padding:24px;color:white;font-family:Arial,sans-serif;background:radial-gradient(circle at 20% 0%,rgba(216,180,106,.20),transparent 30%),radial-gradient(circle at 85% 15%,rgba(216,180,106,.10),transparent 28%),linear-gradient(180deg,#080808,#000)}
        .top{border:1px solid rgba(216,180,106,.28);border-radius:32px;padding:26px;margin-bottom:20px;background:linear-gradient(135deg,rgba(12,12,12,.94),rgba(35,24,8,.65));display:flex;justify-content:space-between;align-items:center}
        .back{color:#d8b46a;text-decoration:none;font-size:14px}
        h1{margin:10px 0 8px;font-size:38px} h2,h3,p{margin:0}
        .muted{color:#aaa;font-size:14px;line-height:1.5}.gold{color:#d8b46a}
        .badge{border:1px solid #d8b46a;color:#f3d58d;border-radius:999px;padding:10px 16px;font-weight:900;font-size:13px}
        .layout{display:grid;grid-template-columns:320px 1fr 300px;gap:18px}
        .panel{border:1px solid rgba(216,180,106,.18);border-radius:28px;background:rgba(8,8,8,.82);padding:18px}
        .filterBox{border:1px solid #252525;border-radius:22px;padding:15px;background:#101010;margin-bottom:13px}
        .filterTitle{color:#d8b46a;font-weight:900;margin-bottom:12px}
        .input{width:100%;padding:13px;border-radius:15px;border:1px solid rgba(216,180,106,.25);background:#080808;color:white;outline:none;margin-top:8px}
        .optionGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
        .option{border:1px solid rgba(216,180,106,.25);border-radius:14px;padding:10px;text-align:center;color:#d8b46a;background:#080808;font-weight:800;font-size:13px}
        .option.active{background:linear-gradient(135deg,#f3d58d,#c99a39);color:#000}
        .slider{height:9px;border-radius:999px;background:#232323;margin:18px 0 10px;position:relative}
        .slider:before{content:"";position:absolute;left:18%;right:28%;top:0;bottom:0;border-radius:999px;background:linear-gradient(90deg,#d8b46a,#f3d58d)}
        .ageRow{display:flex;justify-content:space-between;color:#aaa;font-size:13px}
        .mainHeader{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:12px}
        .tabs{display:flex;gap:10px;flex-wrap:wrap}
        .tab{border:1px solid rgba(216,180,106,.25);color:#d8b46a;background:#101010;border-radius:999px;padding:10px 14px;font-weight:900;font-size:13px}
        .tab.active{color:#000;background:linear-gradient(135deg,#f3d58d,#c99a39)}
        .userList{display:grid;gap:12px}
        .user{display:grid;grid-template-columns:64px 1fr 210px;gap:14px;align-items:center;border:1px solid #252525;border-radius:24px;padding:14px;background:linear-gradient(135deg,rgba(216,180,106,.08),rgba(12,12,12,.94))}
        .avatar,.miniAvatar{border-radius:50%;background:linear-gradient(135deg,#f7dc92,#8d671f);color:#000;display:flex;align-items:center;justify-content:center;font-weight:900;flex-shrink:0}
        .avatar{width:54px;height:54px;font-size:20px}.miniAvatar{width:40px;height:40px}
        .info{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}
        .pill{border:1px solid #252525;background:#101010;border-radius:999px;padding:7px 10px;color:#ddd;font-size:13px}
        .match{color:#32d583;font-size:13px;margin-top:5px;font-weight:800}
        .actions{display:grid;gap:8px}
        .btn{text-align:center;text-decoration:none;border-radius:15px;padding:11px;font-weight:900}
        .primary{background:linear-gradient(135deg,#f3d58d,#c99a39);color:#000}
        .secondary{background:#111;border:1px solid rgba(216,180,106,.28);color:#d8b46a}
        .sideBox{border:1px solid #252525;border-radius:22px;padding:15px;background:#101010;margin-bottom:13px}
        .mini{display:flex;align-items:center;gap:11px;margin-top:13px}
        @media(max-width:1150px){.layout{grid-template-columns:1fr}.user{grid-template-columns:54px 1fr}.actions{grid-column:1/3}}
        @media(max-width:650px){.top{flex-direction:column;align-items:flex-start;gap:14px}.mainHeader{flex-direction:column;align-items:flex-start}}
      `}</style>

      <section className="top">
        <div>
          <Link href="/dashboard" className="back">← Dashboard</Link>
          <h1>Keşfet</h1>
          <p className="muted">Sana uygun global arkadaşları, dil partnerlerini ve çevrimiçi kullanıcıları keşfet.</p>
        </div>
        <div className="badge">MEYLOX SEARCH</div>
      </section>

      <section className="layout">
        <aside className="panel">
          <h2>Filtreler</h2>
          <p className="muted">Şimdilik görsel filtre. Supabase bağlanınca çalışacak.</p>

          <div className="filterBox">
            <div className="filterTitle">Keşif Modu</div>
            <div className="optionGrid">
              <div className="option active">Mükemmel</div>
              <div className="option">Rastgele</div>
              <div className="option">Yeni</div>
            </div>
          </div>

          <div className="filterBox">
            <div className="filterTitle">Cinsiyet</div>
            <div className="optionGrid">
              <div className="option active">Any</div>
              <div className="option">Male</div>
              <div className="option">Female</div>
            </div>
          </div>

          <div className="filterBox">
            <div className="filterTitle">Yaş Aralığı</div>
            <div className="slider"></div>
            <div className="ageRow"><span>18</span><span>35</span></div>
          </div>

          <div className="filterBox">
            <div className="filterTitle">Dil</div>
            <input className="input" placeholder="Konuştuğu dil" />
            <input className="input" placeholder="Öğrenmek istediği dil" />
          </div>

          <div className="filterBox">
            <div className="filterTitle">Ülke / Durum</div>
            <input className="input" placeholder="Ülke seç" />
            <div className="optionGrid" style={{ marginTop: 10 }}>
              <div className="option active">Online</div>
              <div className="option">Yakın</div>
              <div className="option">Aktif</div>
            </div>
          </div>
        </aside>

        <section className="panel">
          <div className="mainHeader">
            <div>
              <h2>Uygun Kişiler</h2>
              <p className="muted">Dil öğrenme ve global arkadaşlık için öneriler.</p>
            </div>
            <div className="tabs">
              <div className="tab active">Mükemmel Eşleşme</div>
              <div className="tab">Çevrimiçi</div>
              <div className="tab">Rastgele</div>
            </div>
          </div>

          <div className="userList">
            {users.slice(0, 2).map((u) => (
              <div className="user" key={u.username}>
                <div className="avatar">{u.avatar}</div>
                <div>
                  <h3>{u.name} <span className="gold">{u.username}</span></h3>
                  <p className="match">⭐ {u.match}</p>
                  <div className="info">
                    <span className="pill">{u.country}</span>
                    <span className="pill">🎂 {u.age}</span>
                    <span className="pill">👤 {u.gender}</span>
                    <span className="pill">🗣 {u.speaks}</span>
                    <span className="pill">📚 {u.learns} öğreniyor</span>
                    <span className="pill">🟢 {u.status}</span>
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

            {users.slice(2).map((u) => (
              <div className="user" key={u.username}>
                <div className="avatar">{u.avatar}</div>
                <div>
                  <h3>{u.name} <span className="gold">{u.username}</span></h3>
                  <p className="match">⭐ {u.match}</p>
                  <div className="info">
                    <span className="pill">{u.country}</span>
                    <span className="pill">🎂 {u.age}</span>
                    <span className="pill">👤 {u.gender}</span>
                    <span className="pill">🗣 {u.speaks}</span>
                    <span className="pill">📚 {u.learns} öğreniyor</span>
                    <span className="pill">🟢 {u.status}</span>
                  </div>
                </div>
                <div className="actions">
                  <Link href="/messages" className="btn primary">Mesaj Gönder</Link>
                  <Link href="/profile" className="btn secondary">Profili Gör</Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="panel">
          <div className="sideBox">
            <h3>Mükemmel Eşleşme Nedir?</h3>
            <p className="muted">
              Senin öğrenmek istediğin dili konuşan ve senin konuştuğun dili öğrenmek isteyen kişiler.
              Bu dating değil, dil partneri eşleşmesidir.
            </p>
          </div>

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI<br />300x250</div>
          */}

          <div className="sideBox">
            <h3>Hızlı Keşif</h3>
            <div className="mini"><div className="miniAvatar">🌍</div><div><b>Rastgele Global</b><p className="muted">Farklı ülkelerden kişiler</p></div></div>
            <div className="mini"><div className="miniAvatar">🟢</div><div><b>Çevrimiçi</b><p className="muted">Şu an aktif kullanıcılar</p></div></div>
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