import Link from "next/link";

const user = {
  avatar: "M",
  name: "Maria Silva",
  username: "@maria.global",
  country: "🇧🇷 Brezilya",
  city: "Rio de Janeiro",
  age: 26,
  native_language: "Portekizce",
  learning_language: "Türkçe",
  about: "Merhaba! Ben Maria. Farklı kültürleri keşfetmeyi ve yeni diller öğrenmeyi çok seviyorum. Türkçe öğreniyorum, benimle pratik yapmak ister misin?",
  joined: "Mart 2024",
  friends: 89,
  posts: 24,
  lastSeen: "Şu an çevrimiçi",
  isOnline: true,
  interests: ["Seyahat", "Dil Öğrenme", "Fotoğrafçılık", "Kültür", "Yemek", "Müzik"],
  myInterests: ["Seyahat", "Dil Öğrenme", "Müzik"],
  visited: [
    { flag: "🇹🇷", name: "Türkiye", city: "İstanbul", note: "Boğaz manzarası inanılmazdı!", year: "2023" },
    { flag: "🇦🇷", name: "Arjantin", city: "Buenos Aires", note: "Tango kültürü muhteşem.", year: "2022" },
    { flag: "🇫🇷", name: "Fransa", city: "Paris", note: "Sanat müzeleri çok zengin.", year: "2023" },
  ],
  wantToVisit: [
    { flag: "🇯🇵", name: "Japonya", city: "Tokyo", note: "Anime ve yemek kültürü için!" },
    { flag: "🇰🇷", name: "Güney Kore", city: "Seul", note: "K-Pop ve sokak yemekleri." },
  ],
  nextRoute: [
    { flag: "🇮🇹", name: "İtalya", city: "Roma", note: "2024 yaz planım!", date: "Ağustos 2024" },
  ],
  posts_list: [
    { text: "İstanbul'da bir hafta geçirdim. Türk mutfağı inanılmaz! Özellikle baklava 😍", time: "2 gün önce", likes: 34, comments: 12, type: "Seyahat" },
    { text: "Türkçe öğreniyorum. 'Merhaba' artık kolay geliyor! Kim benimle pratik yapmak ister?", time: "5 gün önce", likes: 28, comments: 19, type: "Dil Öğrenme" },
    { text: "Rio'dan gün batımı 🌅 Evim her zaman güzel.", time: "1 hafta önce", likes: 51, comments: 8, type: "Fotoğraf" },
  ],
};

export default function UserProfilePage() {
  return (
    <main className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:#060606;}
        .page{min-height:100vh;background:#060606;color:white;font-family:'Inter',Arial,sans-serif;padding-bottom:80px;}
        .topNav{position:fixed;top:0;left:0;right:0;height:52px;background:rgba(6,6,6,0.92);backdrop-filter:blur(20px);border-bottom:1px solid rgba(212,175,55,0.1);display:flex;align-items:center;padding:0 24px;z-index:200;}
        .backLink{color:#d4af37;text-decoration:none;font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px;opacity:0.8;transition:opacity 0.2s;}
        .backLink:hover{opacity:1;}
        .cover{margin-top:52px;height:340px;position:relative;overflow:hidden;background:linear-gradient(160deg,rgba(212,175,55,0.3) 0%,rgba(30,77,183,0.2) 50%,rgba(6,6,6,0.98) 100%),radial-gradient(ellipse at 20% 60%,rgba(212,175,55,0.25),transparent 50%),radial-gradient(ellipse at 80% 30%,rgba(30,77,183,0.2),transparent 50%),#0c0c0c;}
        .coverPattern{position:absolute;inset:0;background-image:radial-gradient(rgba(212,175,55,0.08) 1px,transparent 1px);background-size:32px 32px;pointer-events:none;}
        .coverWm{position:absolute;right:-40px;bottom:-60px;font-size:380px;opacity:0.04;pointer-events:none;user-select:none;line-height:1;}
        .coverFade{position:absolute;bottom:0;left:0;right:0;height:160px;background:linear-gradient(to top,#060606,transparent);pointer-events:none;}
        .profileWrap{max-width:1100px;margin:0 auto;padding:0 24px;}
        .avatarRow{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-top:-72px;position:relative;z-index:10;margin-bottom:16px;flex-wrap:wrap;}
        .avatarBox{position:relative;flex-shrink:0;}
        .avatar{width:130px;height:130px;border-radius:50%;background:linear-gradient(135deg,#f8d875,#d4af37,#a07010);color:#000;font-size:50px;font-weight:900;display:flex;align-items:center;justify-content:center;border:5px solid #060606;box-shadow:0 0 60px rgba(212,175,55,0.4),0 8px 40px rgba(0,0,0,0.6);}
        .onlineDot{position:absolute;bottom:8px;right:8px;width:22px;height:22px;border-radius:50%;background:#22c55e;border:4px solid #060606;box-shadow:0 0 14px rgba(34,197,94,0.6);}
        .actionBtns{display:flex;gap:10px;flex-wrap:wrap;padding-bottom:6px;}
        .btn{padding:11px 22px;border-radius:12px;font-size:13px;font-weight:600;cursor:pointer;border:none;transition:all 0.2s;font-family:'Inter',Arial,sans-serif;white-space:nowrap;}
        .btnGold{background:linear-gradient(135deg,#d4af37,#f8d875);color:#000;box-shadow:0 4px 20px rgba(212,175,55,0.3);}
        .btnGold:hover{opacity:0.9;transform:translateY(-1px);}
        .btnOutline{background:rgba(255,255,255,0.05);border:1px solid rgba(212,175,55,0.4);color:#d4af37;}
        .btnOutline:hover{border-color:#d4af37;background:rgba(212,175,55,0.08);}
        .nameBlock{margin-bottom:16px;}
        .nameRow{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:4px;}
        .bigName{font-size:26px;font-weight:700;letter-spacing:-0.3px;}
        .safeBadge{background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);border-radius:999px;padding:4px 12px;font-size:11px;color:#4ade80;font-weight:600;}
        .username{color:#d4af37;font-size:15px;margin-bottom:6px;}
        .metaRow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:13px;color:rgba(255,255,255,0.4);margin-bottom:6px;}
        .onlineStatus{display:flex;align-items:center;gap:6px;color:#4ade80;font-size:12px;font-weight:500;}
        .greenDot{width:7px;height:7px;border-radius:50%;background:#22c55e;box-shadow:0 0 8px rgba(34,197,94,0.6);}
        .statsRow{display:flex;gap:24px;padding:14px 0;border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);margin-bottom:28px;flex-wrap:wrap;}
        .stat{text-align:center;}
        .statNum{font-size:20px;font-weight:700;color:#d4af37;}
        .statLabel{font-size:11px;color:rgba(255,255,255,0.35);margin-top:1px;}
        .layout{display:grid;grid-template-columns:1fr 280px;gap:20px;align-items:start;}
        .card{background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:20px;padding:20px;margin-bottom:16px;transition:border-color 0.2s;}
        .card:hover{border-color:rgba(212,175,55,0.12);}
        .sectionTitle{font-size:13px;font-weight:700;color:#d4af37;margin-bottom:14px;display:flex;align-items:center;gap:7px;letter-spacing:0.3px;text-transform:uppercase;}
        .aboutText{font-size:14px;color:rgba(255,255,255,0.6);line-height:1.8;}
        .langRow{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:13px;color:rgba(255,255,255,0.55);}
        .langRow:last-child{border-bottom:none;}
        .langBadge{padding:4px 14px;border-radius:999px;font-size:12px;font-weight:600;}
        .langNative{background:rgba(212,175,55,0.12);border:1px solid rgba(212,175,55,0.25);color:#d4af37;}
        .langLearning{background:rgba(107,163,255,0.1);border:1px solid rgba(107,163,255,0.25);color:#6ba3ff;}
        .tagWrap{display:flex;flex-wrap:wrap;gap:7px;}
        .tag{padding:6px 13px;border-radius:999px;font-size:12px;font-weight:500;border:1px solid rgba(212,175,55,0.2);background:rgba(212,175,55,0.06);color:rgba(212,175,55,0.85);}
        .mapGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;}
        .mapChip{border-radius:14px;padding:12px;display:flex;gap:10px;align-items:center;}
        .mapChipVisited{background:rgba(34,197,94,0.07);border:1px solid rgba(34,197,94,0.18);}
        .mapChipWant{background:rgba(212,175,55,0.07);border:1px solid rgba(212,175,55,0.18);}
        .mapChipNext{background:rgba(107,163,255,0.07);border:1px solid rgba(107,163,255,0.2);grid-column:span 2;}
        .mapEmoji{font-size:28px;flex-shrink:0;}
        .mapChipName{font-size:13px;font-weight:600;margin-bottom:2px;}
        .mapChipCity{font-size:11px;color:rgba(255,255,255,0.35);}
        .mapBadge{font-size:10px;font-weight:600;padding:2px 8px;border-radius:999px;display:inline-block;margin-top:4px;}
        .badgeGreen{background:rgba(34,197,94,0.1);color:#4ade80;border:1px solid rgba(34,197,94,0.2);}
        .badgeGold{background:rgba(212,175,55,0.1);color:#d4af37;border:1px solid rgba(212,175,55,0.2);}
        .badgeBlue{background:rgba(107,163,255,0.1);color:#6ba3ff;border:1px solid rgba(107,163,255,0.2);}
        .mapGroupLabel{font-size:11px;color:rgba(255,255,255,0.25);margin-bottom:8px;letter-spacing:0.5px;text-transform:uppercase;}
        .gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}
        .galleryItem{aspect-ratio:1;border-radius:14px;background:linear-gradient(135deg,rgba(212,175,55,0.08),rgba(30,77,183,0.05),#111);border:1px solid rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;font-size:24px;color:rgba(255,255,255,0.1);cursor:pointer;transition:all 0.2s;}
        .galleryItem:hover{border-color:rgba(212,175,55,0.25);color:rgba(212,175,55,0.35);background:rgba(212,175,55,0.05);}
        .post{border:1px solid rgba(255,255,255,0.06);border-radius:16px;padding:16px;margin-bottom:10px;background:rgba(255,255,255,0.015);transition:border-color 0.2s;}
        .post:hover{border-color:rgba(212,175,55,0.15);}
        .postHead{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
        .postAvatar{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#f8d875,#d4af37);color:#000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;flex-shrink:0;}
        .postName{font-size:13px;font-weight:600;}
        .postTime{font-size:11px;color:rgba(255,255,255,0.3);}
        .postType{font-size:11px;padding:3px 10px;border-radius:999px;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:#d4af37;margin-left:auto;}
        .postText{font-size:14px;color:rgba(255,255,255,0.6);line-height:1.75;margin-bottom:12px;}
        .reactions{display:flex;gap:7px;}
        .react{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:999px;padding:5px 12px;font-size:12px;color:rgba(255,255,255,0.4);cursor:pointer;transition:all 0.2s;}
        .react:hover{border-color:rgba(212,175,55,0.3);color:#d4af37;}
        .sidePanel{position:sticky;top:68px;}
        .sideCard{background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:18px;margin-bottom:14px;}
        .sideTitle{font-size:12px;font-weight:700;color:#d4af37;margin-bottom:12px;letter-spacing:0.5px;text-transform:uppercase;}
        .quickInfo{font-size:13px;color:rgba(255,255,255,0.5);display:flex;flex-direction:column;gap:8px;}
        .qRow{display:flex;align-items:center;gap:8px;}
        .commonItem{display:flex;align-items:center;gap:8px;padding:8px;border-radius:10px;background:rgba(34,197,94,0.05);border:1px solid rgba(34,197,94,0.12);margin-bottom:7px;font-size:12px;}
        .commonIcon{width:28px;height:28px;border-radius:8px;background:rgba(34,197,94,0.1);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;}
        .securityLinks{display:flex;gap:12px;justify-content:center;}
        .secLink{background:none;border:none;color:rgba(255,255,255,0.18);font-size:11px;cursor:pointer;font-family:'Inter',Arial,sans-serif;transition:color 0.2s;text-decoration:underline;text-underline-offset:3px;}
        .secLink:hover{color:rgba(239,68,68,0.5);}
        .divider{height:1px;background:rgba(255,255,255,0.06);margin:14px 0;}
        @media(max-width:900px){.layout{grid-template-columns:1fr;}.sidePanel{position:static;}.mapGrid{grid-template-columns:1fr;}.mapChipNext{grid-column:span 1;}}
        @media(max-width:600px){.cover{height:200px;}.avatar{width:90px;height:90px;font-size:34px;}.bigName{font-size:20px;}.actionBtns{width:100%;}.btn{flex:1;text-align:center;}.gallery{grid-template-columns:repeat(3,1fr);}}
      `}</style>

      <div className="topNav">
        <Link href="/dashboard" className="backLink">← Ana Sayfa&apos;ya Dön</Link>
      </div>

      <div className="cover">
        <div className="coverPattern" />
        <div className="coverWm">🌍</div>
        <div className="coverFade" />
      </div>

      <div className="profileWrap">
        <div className="avatarRow">
          <div className="avatarBox">
            <div className="avatar">{user.avatar}</div>
            {user.isOnline && <div className="onlineDot" />}
          </div>
          <div className="actionBtns">
            <button className="btn btnGold">+ Arkadaş Ekle</button>
            <button className="btn btnOutline">💬 Mesaj Gönder</button>
          </div>
        </div>

        <div className="nameBlock">
          <div className="nameRow">
            <span className="bigName">{user.name}</span>
            <span className="safeBadge">✓ Güvenli Profil</span>
          </div>
          <div className="username">{user.username}</div>
          <div className="metaRow">
            <span>📍 {user.city}, {user.country}</span>
            <span>🎂 {user.age} yaş</span>
            <span>📅 {user.joined}</span>
          </div>
          <div className="onlineStatus">
            <span className="greenDot" />
            {user.lastSeen}
          </div>
        </div>

        <div className="statsRow">
          <div className="stat"><div className="statNum">{user.friends}</div><div className="statLabel">Arkadaş</div></div>
          <div className="stat"><div className="statNum">{user.posts}</div><div className="statLabel">Paylaşım</div></div>
          <div className="stat"><div className="statNum">{user.visited.length}</div><div className="statLabel">Gezdim</div></div>
          <div className="stat"><div className="statNum">{user.wantToVisit.length}</div><div className="statLabel">Gitmek İstiyorum</div></div>
        </div>

        <div className="layout">
          <div>
            <div className="card">
              <div className="sectionTitle">📷 Fotoğraflar</div>
              <div className="gallery">
                {[...Array(6)].map((_,i) => (
                  <div key={i} className="galleryItem">📷</div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="sectionTitle">👤 Hakkında</div>
              <p className="aboutText">{user.about}</p>
            </div>

            <div className="card">
              <div className="sectionTitle">🗣 Diller</div>
              <div className="langRow"><span>Anadil</span><span className="langBadge langNative">{user.native_language}</span></div>
              <div className="langRow"><span>Öğreniyor</span><span className="langBadge langLearning">{user.learning_language}</span></div>
              <div className="divider" />
              <div className="sectionTitle">✨ İlgi Alanları</div>
              <div className="tagWrap">
                {user.interests.map(i => <span key={i} className="tag">{i}</span>)}
              </div>
            </div>

            <div className="card">
              <div className="sectionTitle">🗺️ Seyahat Haritası</div>
              <div className="mapGroupLabel">✅ Gezdim</div>
              <div className="mapGrid">
                {user.visited.map(v => (
                  <div key={v.name} className="mapChip mapChipVisited">
                    <div className="mapEmoji">{v.flag}</div>
                    <div>
                      <div className="mapChipName">{v.name}</div>
                      <div className="mapChipCity">🏙 {v.city} • {v.year}</div>
                      <span className="mapBadge badgeGreen">✓ Gittim</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mapGroupLabel" style={{ marginTop:14 }}>✈️ Gitmek İstiyorum</div>
              <div className="mapGrid">
                {user.wantToVisit.map(v => (
                  <div key={v.name} className="mapChip mapChipWant">
                    <div className="mapEmoji">{v.flag}</div>
                    <div>
                      <div className="mapChipName">{v.name}</div>
                      <div className="mapChipCity">🏙 {v.city}</div>
                      <span className="mapBadge badgeGold">✈ Gitmek istiyorum</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mapGroupLabel" style={{ marginTop:14 }}>🔜 Sıradaki Rota</div>
              <div className="mapGrid">
                {user.nextRoute.map(v => (
                  <div key={v.name} className="mapChip mapChipNext">
                    <div className="mapEmoji">{v.flag}</div>
                    <div>
                      <div className="mapChipName">{v.name} — {v.city}</div>
                      <div className="mapChipCity">📅 {v.date} • {v.note}</div>
                      <span className="mapBadge badgeBlue">🔜 Sıradaki rota</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="sectionTitle">📝 Son Paylaşımlar</div>
              {user.posts_list.map((post,i) => (
                <div key={i} className="post">
                  <div className="postHead">
                    <div className="postAvatar">{user.avatar}</div>
                    <div>
                      <div className="postName">{user.name}</div>
                      <div className="postTime">{post.time}</div>
                    </div>
                    <span className="postType">{post.type}</span>
                  </div>
                  <p className="postText">{post.text}</p>
                  <div className="reactions">
                    <span className="react">❤️ {post.likes}</span>
                    <span className="react">💬 {post.comments}</span>
                    <span className="react">↗ Paylaş</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sidePanel">
            <div className="sideCard">
              <div className="sideTitle">Hızlı Bilgiler</div>
              <div className="quickInfo">
                <div className="qRow">🌍 <span>{user.country}</span></div>
                <div className="qRow">📍 <span>{user.city}</span></div>
                <div className="qRow">🗣 <span>Anadil: {user.native_language}</span></div>
                <div className="qRow">📚 <span>Öğreniyor: {user.learning_language}</span></div>
                <div className="qRow">📅 <span>Üye: {user.joined}</span></div>
              </div>
              <div className="divider" />
              <div style={{ display:'flex', gap:8, flexDirection:'column' }}>
                <button className="btn btnGold" style={{ width:'100%' }}>+ Arkadaş Ekle</button>
                <button className="btn btnOutline" style={{ width:'100%' }}>💬 Mesaj Gönder</button>
              </div>
            </div>

            <div className="sideCard">
              <div className="sideTitle">🤝 Ortak Noktalar</div>
              {user.interests.filter(i => user.myInterests.includes(i)).map(i => (
                <div key={i} className="commonItem">
                  <div className="commonIcon">✨</div>
                  <div>
                    <div style={{ fontWeight:600, fontSize:12 }}>{i}</div>
                    <div style={{ fontSize:10, color:'rgba(255,255,255,0.3)' }}>Ortak ilgi alanı</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="sideCard" style={{ border:'1px solid rgba(34,197,94,0.2)' }}>
              <div className="sideTitle" style={{ color:'#4ade80' }}>🛡 Güvenli Profil</div>
              <p style={{ fontSize:12, color:'rgba(255,255,255,0.35)', lineHeight:1.6 }}>
                Bu profil Meylox güvenlik standartlarına uygundur. Meylox dating app değildir.
              </p>
            </div>

            {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
            <div className="ad">REKLAM ALANI<br />300x250</div>
            */}

            <div className="securityLinks">
              <button className="secLink">🚩 Raporla</button>
              <button className="secLink">🚫 Engelle</button>
              <button className="secLink">⚠️ Şikayet</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}