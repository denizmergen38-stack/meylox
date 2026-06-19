import Link from "next/link";

const posts = [
  {
    avatar: "M",
    name: "Maria",
    user: "@maria.connect",
    country: "🇧🇷 Brezilya",
    type: "Seyahat",
    text: "Bugün İstanbul fotoğraflarına baktım. Bir gün Türkiye'yi gezmek ve Türkçe pratik yapmak istiyorum.",
    image: "İstanbul • kültür paylaşımı",
    likes: 34,
    comments: 12,
    time: "8 dk önce",
    boosted: true,
  },
  {
    avatar: "K",
    name: "Kenji",
    user: "@kenji.global",
    country: "🇯🇵 Japonya",
    type: "Dil Öğrenme",
    text: "Türkçe öğreniyorum. Bana günlük konuşma cümleleri öğretecek arkadaşlar arıyorum.",
    image: "",
    likes: 18,
    comments: 5,
    time: "22 dk önce",
    boosted: false,
  },
  {
    avatar: "L",
    name: "Lina",
    user: "@lina.de",
    country: "🇩🇪 Almanya",
    type: "Kültür",
    text: "Almanya'da kahve kültürü çok yaygın. Sizin ülkenizde insanlar genelde nerede sohbet eder?",
    image: "Kahve • şehir hayatı",
    likes: 41,
    comments: 9,
    time: "1 saat önce",
    boosted: false,
  },
];

export default function CommunityFeedPage() {
  return (
    <main className="page">
      <style>{`
        *{box-sizing:border-box}
        body{margin:0}
        .page{min-height:100vh;padding:24px;color:white;font-family:Arial,sans-serif;background:radial-gradient(circle at 20% 0%,rgba(216,180,106,.20),transparent 30%),radial-gradient(circle at 85% 15%,rgba(216,180,106,.10),transparent 28%),linear-gradient(180deg,#080808,#000);position:relative;overflow-x:hidden;}
        .treeBg{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font-size:720px;opacity:.025;color:#d4af37;pointer-events:none;z-index:0;}
        .top,.layout{position:relative;z-index:1}
        .top{border:1px solid rgba(216,180,106,.28);border-radius:32px;padding:26px;margin-bottom:20px;background:linear-gradient(135deg,rgba(12,12,12,.94),rgba(35,24,8,.65));display:flex;justify-content:space-between;align-items:center;}
        .back{color:#d8b46a;text-decoration:none;font-size:14px;}
        h1{margin:10px 0 8px;font-size:38px}
        h2,h3,p{margin:0}
        .muted{color:#aaa;font-size:14px;line-height:1.5;}
        .gold{color:#d8b46a}
        .badge{border:1px solid #d8b46a;color:#f3d58d;border-radius:999px;padding:10px 16px;font-weight:900;font-size:13px;background:rgba(216,180,106,.06);}
        .layout{display:grid;grid-template-columns:220px minmax(0,1fr) 260px;gap:20px;}
        .panel{border:1px solid rgba(216,180,106,.18);border-radius:28px;background:rgba(8,8,8,.84);padding:16px;backdrop-filter:blur(14px);}
        .category{display:grid;gap:9px;margin-top:14px;}
        .cat{display:flex;justify-content:space-between;align-items:center;border:1px solid #252525;border-radius:16px;background:#101010;padding:11px;color:#ddd;font-size:14px;}
        .composer{border:1px solid rgba(216,180,106,.24);border-radius:28px;padding:20px;background:linear-gradient(135deg,rgba(216,180,106,.10),rgba(12,12,12,.96));margin-bottom:16px;box-shadow:0 30px 80px rgba(0,0,0,.28);}
        .composerTop{display:flex;gap:12px;align-items:center;margin-bottom:14px;}
        .avatar,.miniAvatar{border-radius:50%;background:linear-gradient(135deg,#f7dc92,#8d671f);color:#000;display:flex;align-items:center;justify-content:center;font-weight:900;flex-shrink:0;}
        .avatar{width:54px;height:54px;font-size:20px;box-shadow:0 0 26px rgba(216,180,106,.22);}
        .miniAvatar{width:40px;height:40px;}
        .textarea{width:100%;min-height:150px;border:1px solid #292929;border-radius:22px;background:#101010;color:white;padding:16px;outline:none;resize:none;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;}
        .composerActions{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px;flex-wrap:wrap;}
        .toolRow{display:flex;gap:9px;flex-wrap:wrap;}
        .tool{border:1px solid rgba(216,180,106,.24);border-radius:999px;background:#101010;color:#d8b46a;padding:9px 12px;font-weight:800;font-size:13px;}
        .btn{border:0;border-radius:16px;padding:12px 16px;font-weight:900;text-decoration:none;cursor:pointer;}
        .primary{background:linear-gradient(135deg,#f3d58d,#c99a39);color:#000;}
        .secondary{background:#111;border:1px solid rgba(216,180,106,.28);color:#d8b46a;}
        .feedTabs{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0;}
        .tab{border:1px solid rgba(216,180,106,.24);border-radius:999px;background:#101010;color:#d8b46a;padding:10px 13px;font-weight:900;font-size:13px;}
        .tab.active{background:linear-gradient(135deg,#f3d58d,#c99a39);color:#000;}
        .post{border:1px solid rgba(255,255,255,.09);border-radius:30px;padding:22px;background:rgba(5,5,5,.78);margin-bottom:16px;box-shadow:0 25px 70px rgba(0,0,0,.28);}
        .postHead{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:14px;}
        .postUser{display:flex;gap:12px;align-items:center;}
        .postText{color:rgba(255,255,255,.76);line-height:1.75;font-size:16px;margin:14px 0;}
        .fakeImage{min-height:420px;border-radius:24px;border:1px solid rgba(216,180,106,.18);background:linear-gradient(to top,rgba(0,0,0,.78),rgba(0,0,0,.12)),radial-gradient(circle at 30% 20%,rgba(216,180,106,.23),transparent 28%),radial-gradient(circle at 70% 65%,rgba(37,99,235,.14),transparent 32%),#151515;display:flex;align-items:flex-end;padding:22px;color:#f3d58d;font-size:20px;font-weight:900;margin-top:14px;}
        .postStats{display:flex;justify-content:space-between;align-items:center;margin-top:16px;gap:12px;flex-wrap:wrap;}
        .reactions{display:flex;gap:10px;flex-wrap:wrap;}
        .react{border:1px solid #252525;border-radius:999px;background:#101010;color:#ddd;padding:9px 12px;font-size:13px;}
        .boost{color:#000;background:linear-gradient(135deg,#f3d58d,#c99a39);border-radius:999px;padding:8px 11px;font-size:12px;font-weight:900;white-space:nowrap;}
        .sideBox{border:1px solid #252525;border-radius:22px;padding:15px;background:#101010;margin-bottom:13px;}
        .trend{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:14px;}
        .trend:last-child{border-bottom:0;}
        @media(max-width:1150px){.layout{grid-template-columns:1fr}.treeBg{font-size:420px}}
        @media(max-width:650px){.top{flex-direction:column;align-items:flex-start;gap:14px}.postHead{flex-direction:column}.fakeImage{min-height:260px}.treeBg{font-size:260px}}
      `}</style>

      <div className="treeBg">🌳</div>

      <section className="top">
        <div>
          <Link href="/dashboard" className="back">← Ana Sayfa</Link>
          <h1>Topluluk Akışı</h1>
          <p className="muted">Durum paylaş, fotoğraf ekle, kültürünü anlat ve dil öğrenme yolculuğunu global toplulukla paylaş.</p>
        </div>
        <div className="badge">MEYLOX COMMUNITY</div>
      </section>

      <section className="layout">
        <aside className="panel">
          <h2>Topluluk</h2>
          <p className="muted">Akışı kategoriye göre keşfet.</p>
          <div className="category">
            <div className="cat"><span>🌍 Tümü</span><b className="gold">128</b></div>
            <div className="cat"><span>📷 Fotoğraf</span><b className="gold">42</b></div>
            <div className="cat"><span>🗣 Dil</span><b className="gold">31</b></div>
            <div className="cat"><span>✈️ Seyahat</span><b className="gold">18</b></div>
            <div className="cat"><span>🏛 Kültür</span><b className="gold">24</b></div>
            <div className="cat"><span>⭐ Öne Çıkan</span><b className="gold">6</b></div>
          </div>
          <div className="sideBox" style={{ marginTop: 14 }}>
            <h3>Kurallar</h3>
            <p className="muted">+18 içerik, taciz, spam ve fake hesap davranışı yasaktır.</p>
          </div>
        </aside>

        <section className="panel">
          <div className="composer">
            <div className="composerTop">
              <div className="avatar">D</div>
              <div>
                <h3>Deniz Mergen</h3>
                <p className="muted">Bugün toplulukla ne paylaşmak istersin?</p>
              </div>
            </div>
            <textarea className="textarea" placeholder="Durum yaz, dil öğrenme hedefini paylaş veya kültüründen bir şey anlat..." readOnly />
            <div className="composerActions">
              <div className="toolRow">
                <button className="tool">📷 Fotoğraf</button>
                <button className="tool">🌍 Kültür</button>
                <button className="tool">🗣 Dil</button>
                <button className="tool">✈️ Seyahat</button>
              </div>
              <button className="btn primary">Paylaş</button>
            </div>
          </div>

          <div className="feedTabs">
            <div className="tab active">Tümü</div>
            <div className="tab">Fotoğraflar</div>
            <div className="tab">Dil Öğrenme</div>
            <div className="tab">Popüler</div>
            <div className="tab">Öne Çıkan</div>
          </div>

          {posts.slice(0, 1).map((post) => (
            <article className="post" key={post.user}>
              <div className="postHead">
                <div className="postUser">
                  <div className="avatar">{post.avatar}</div>
                  <div>
                    <h3>{post.name} <span className="gold">{post.user}</span></h3>
                    <p className="muted">{post.time}</p>
                    <p className="gold">{post.country} • {post.type}</p>
                  </div>
                </div>
                {post.boosted && <div className="boost">⭐ 24 Saat Öne Çıkan</div>}
              </div>
              <p className="postText">{post.text}</p>
              {post.image && <div className="fakeImage">{post.image}</div>}
              <div className="postStats">
                <div className="reactions">
                  <span className="react">❤️ {post.likes}</span>
                  <span className="react">💬 {post.comments}</span>
                  <span className="react">↗ Paylaş</span>
                </div>
                <button className="btn secondary">Profili Gör</button>
              </div>
            </article>
          ))}

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">SPONSORLU İÇERİK • 728x90</div>
          */}

          {posts.slice(1).map((post) => (
            <article className="post" key={post.user}>
              <div className="postHead">
                <div className="postUser">
                  <div className="avatar">{post.avatar}</div>
                  <div>
                    <h3>{post.name} <span className="gold">{post.user}</span></h3>
                    <p className="muted">{post.time}</p>
                    <p className="gold">{post.country} • {post.type}</p>
                  </div>
                </div>
                {post.boosted && <div className="boost">⭐ 24 Saat Öne Çıkan</div>}
              </div>
              <p className="postText">{post.text}</p>
              {post.image && <div className="fakeImage">{post.image}</div>}
              <div className="postStats">
                <div className="reactions">
                  <span className="react">❤️ {post.likes}</span>
                  <span className="react">💬 {post.comments}</span>
                  <span className="react">↗ Paylaş</span>
                </div>
                <button className="btn secondary">Profili Gör</button>
              </div>
            </article>
          ))}
        </section>

        <aside className="panel">
          <div className="sideBox">
            <h3>Trend Konular</h3>
            <div className="trend"><span>#TürkçeÖğreniyorum</span><b className="gold">42</b></div>
            <div className="trend"><span>#KültürPaylaşımı</span><b className="gold">37</b></div>
            <div className="trend"><span>#Seyahat</span><b className="gold">21</b></div>
            <div className="trend"><span>#DilPartneri</span><b className="gold">18</b></div>
          </div>

          <div className="sideBox">
            <h3>Öne Çıkarma</h3>
            <p className="muted">Paylaşımını 24 saat üst sıralarda göster. Bu alan ileride boost gelir modeli için kullanılacak.</p>
            <div style={{ marginTop: 12 }}>
              <button className="btn primary">Paylaşımı Öne Çıkar</button>
            </div>
          </div>

          {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
          <div className="ad">REKLAM ALANI<br />300x250</div>
          */}

          <div className="sideBox">
            <h3>Güvenli Topluluk</h3>
            <p className="muted">Meylox dating app değildir. Topluluk; arkadaşlık, dil öğrenme ve kültür paylaşımı içindir.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}