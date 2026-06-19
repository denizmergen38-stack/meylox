import Link from "next/link";

export default function HelpPage() {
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
        .hero{margin-top:52px;padding:60px 24px 50px;text-align:center;background:radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.15), transparent 60%),radial-gradient(ellipse at 20% 100%, rgba(30,77,183,0.1), transparent 50%),#060606;border-bottom:1px solid rgba(255,255,255,0.06);}
        .heroTag{display:inline-block;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.25);border-radius:999px;padding:6px 16px;font-size:11px;font-weight:600;color:#d4af37;letter-spacing:1px;margin-bottom:20px;}
        .heroTitle{font-size:38px;font-weight:700;margin-bottom:8px;letter-spacing:-0.5px;}
        .heroSub{font-size:15px;color:rgba(255,255,255,0.45);margin-bottom:28px;}
        .searchBox{max-width:560px;margin:0 auto 20px;position:relative;}
        .searchInput{width:100%;background:rgba(255,255,255,0.05);border:1px solid rgba(212,175,55,0.25);border-radius:14px;padding:14px 20px;color:white;font-family:'Inter',Arial,sans-serif;font-size:15px;outline:none;transition:border-color 0.2s;}
        .searchInput:focus{border-color:rgba(212,175,55,0.5);background:rgba(255,255,255,0.07);}
        .searchInput::placeholder{color:rgba(255,255,255,0.25);}
        .searchTags{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;}
        .searchTag{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:999px;padding:6px 14px;font-size:12px;color:rgba(255,255,255,0.5);cursor:pointer;transition:all 0.2s;}
        .searchTag:hover{border-color:rgba(212,175,55,0.3);color:#d4af37;}
        .wrap{max-width:1100px;margin:0 auto;padding:40px 24px 0;}
        .layout{display:grid;grid-template-columns:1fr 280px;gap:24px;align-items:start;}
        .sectionTitle{font-size:13px;font-weight:700;color:#d4af37;margin-bottom:16px;letter-spacing:0.5px;text-transform:uppercase;display:flex;align-items:center;gap:8px;}
        .card{background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:20px;padding:20px;margin-bottom:16px;transition:border-color 0.2s;}
        .card:hover{border-color:rgba(212,175,55,0.12);}
        .catGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px;}
        .catCard{background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:16px;padding:18px;cursor:pointer;transition:all 0.2s;text-align:center;}
        .catCard:hover{border-color:rgba(212,175,55,0.3);background:rgba(212,175,55,0.05);}
        .catIcon{font-size:28px;margin-bottom:8px;}
        .catName{font-size:13px;font-weight:600;margin-bottom:4px;}
        .catDesc{font-size:11px;color:rgba(255,255,255,0.35);line-height:1.5;}
        .faqList{display:flex;flex-direction:column;gap:8px;}
        .faqItem{display:flex;align-items:center;gap:12px;padding:14px 16px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:12px;cursor:pointer;transition:all 0.2s;font-size:14px;color:rgba(255,255,255,0.65);}
        .faqItem:hover{border-color:rgba(212,175,55,0.25);color:white;background:rgba(212,175,55,0.04);}
        .faqArrow{margin-left:auto;color:rgba(212,175,55,0.4);font-size:12px;}
        .securityGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;}
        .secCard{background:rgba(239,68,68,0.04);border:1px solid rgba(239,68,68,0.15);border-radius:16px;padding:18px;cursor:pointer;transition:all 0.2s;}
        .secCard:hover{border-color:rgba(239,68,68,0.3);background:rgba(239,68,68,0.07);}
        .secIcon{font-size:26px;margin-bottom:8px;}
        .secName{font-size:13px;font-weight:600;margin-bottom:4px;}
        .secDesc{font-size:11px;color:rgba(255,255,255,0.35);line-height:1.5;}
        .catSelect{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;}
        .catBtn{padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.04);color:rgba(255,255,255,0.5);font-size:12px;cursor:pointer;transition:all 0.2s;font-family:'Inter',Arial,sans-serif;}
        .catBtn:hover{border-color:rgba(212,175,55,0.3);color:#d4af37;}
        .textarea{width:100%;min-height:120px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:14px 16px;color:white;font-family:'Inter',Arial,sans-serif;font-size:14px;outline:none;resize:none;transition:border-color 0.2s;margin-bottom:12px;}
        .textarea:focus{border-color:rgba(212,175,55,0.4);}
        .textarea::placeholder{color:rgba(255,255,255,0.2);}
        .btn{padding:11px 24px;border-radius:12px;font-size:13px;font-weight:600;cursor:pointer;border:none;transition:all 0.2s;font-family:'Inter',Arial,sans-serif;}
        .btnGold{background:linear-gradient(135deg,#d4af37,#f8d875);color:#000;}
        .btnGold:hover{opacity:0.9;transform:translateY(-1px);}
        .premiumGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;}
        .premCard{background:rgba(212,175,55,0.04);border:1px solid rgba(212,175,55,0.12);border-radius:14px;padding:16px;cursor:pointer;transition:all 0.2s;font-size:13px;font-weight:500;color:rgba(255,255,255,0.7);}
        .premCard:hover{border-color:rgba(212,175,55,0.3);color:white;background:rgba(212,175,55,0.08);}
        .rulesList{display:flex;flex-direction:column;gap:10px;}
        .ruleItem{display:flex;align-items:center;gap:10px;font-size:14px;color:rgba(255,255,255,0.6);padding:10px 14px;background:rgba(34,197,94,0.03);border:1px solid rgba(34,197,94,0.1);border-radius:12px;}
        .ruleCheck{color:#4ade80;font-weight:700;flex-shrink:0;}
        .contactCard{background:linear-gradient(135deg,rgba(212,175,55,0.08),rgba(6,6,6,0.95));border:1px solid rgba(212,175,55,0.2);border-radius:18px;padding:24px;text-align:center;}
        .contactEmail{font-size:18px;font-weight:600;color:#d4af37;margin:12px 0;}
        .contactNote{font-size:12px;color:rgba(255,255,255,0.3);line-height:1.6;}
        .sidePanel{position:sticky;top:68px;}
        .sideCard{background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:18px;margin-bottom:14px;}
        .sideTitle{font-size:12px;font-weight:700;color:#d4af37;margin-bottom:12px;letter-spacing:0.5px;text-transform:uppercase;}
        .statusDot{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 8px rgba(34,197,94,0.6);display:inline-block;margin-right:6px;}
        .statusText{font-size:13px;color:#4ade80;font-weight:500;}
        .updateItem{padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:12px;color:rgba(255,255,255,0.45);}
        .updateItem:last-child{border-bottom:none;}
        .updateTitle{font-size:13px;font-weight:600;color:rgba(255,255,255,0.75);margin-bottom:2px;}
        .divider{height:1px;background:rgba(255,255,255,0.06);margin:20px 0;}
        @media(max-width:900px){.layout{grid-template-columns:1fr;}.sidePanel{position:static;}.catGrid{grid-template-columns:repeat(2,1fr);}.securityGrid{grid-template-columns:repeat(2,1fr);}.premiumGrid{grid-template-columns:repeat(2,1fr);}}
        @media(max-width:560px){.heroTitle{font-size:26px;}.catGrid{grid-template-columns:repeat(2,1fr);}.securityGrid{grid-template-columns:1fr;}.premiumGrid{grid-template-columns:1fr;}}
      `}</style>

      <div className="topNav">
        <Link href="/dashboard" className="backLink">← Ana Sayfa&apos;ya Dön</Link>
      </div>

      <div className="hero">
        <div className="heroTag">DESTEK MERKEZİ</div>
        <h1 className="heroTitle">Size nasıl yardımcı olabiliriz?</h1>
        <p className="heroSub">Sorularınızı aşağıdan arayın veya kategorilerden birini seçin</p>
        <div className="searchBox">
          <input className="searchInput" type="text" placeholder="Sorununuzu yazın..." />
        </div>
        <div className="searchTags">
          {["Şifremi unuttum","Hesabım açılmıyor","Premium nedir","Kullanıcı şikayet etmek istiyorum"].map(t => (
            <span key={t} className="searchTag">{t}</span>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="layout">
          <div>
            <div className="card">
              <div className="sectionTitle">📚 Yardım Kategorileri</div>
              <div className="catGrid">
                {[
                  { icon:"🔐", name:"Hesap ve Güvenlik", desc:"Şifre, e-posta, hesap ayarları" },
                  { icon:"💬", name:"Mesajlaşma", desc:"Mesaj gönderme, engelleme" },
                  { icon:"🌍", name:"Dil Öğrenme", desc:"Dil partneri, pratik yapma" },
                  { icon:"⭐", name:"Premium", desc:"Premium özellikler ve ödeme" },
                  { icon:"📢", name:"Reklamlar", desc:"Reklam gösterimi ve kaldırma" },
                  { icon:"🚫", name:"Şikayet ve Ban", desc:"Şikayet, engelleme, ban" },
                ].map(c => (
                  <div key={c.name} className="catCard">
                    <div className="catIcon">{c.icon}</div>
                    <div className="catName">{c.name}</div>
                    <div className="catDesc">{c.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="sectionTitle">🔐 Hesap Sorunları</div>
              <div className="faqList">
                {["Şifremi değiştiremiyorum","E-postamı değiştirmek istiyorum","Hesabımı silmek istiyorum","Hesabımı dondurmak istiyorum"].map(q => (
                  <div key={q} className="faqItem">
                    <span>❓</span><span>{q}</span><span className="faqArrow">→</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="sectionTitle">🛡 Güvenlik Merkezi</div>
              <div className="securityGrid">
                {[
                  { icon:"🚫", name:"Fake Hesap Bildir", desc:"Gerçek olmayan hesapları bildirin" },
                  { icon:"⚠️", name:"Taciz Bildir", desc:"Rahatsız edici davranışları bildirin" },
                  { icon:"📛", name:"Spam Bildir", desc:"İstenmeyen mesaj ve içerikleri bildirin" },
                  { icon:"🔞", name:"18 Yaş Altı Bildir", desc:"Yaşını gizleyen kullanıcıları bildirin" },
                ].map(s => (
                  <div key={s.name} className="secCard">
                    <div className="secIcon">{s.icon}</div>
                    <div className="secName">{s.name}</div>
                    <div className="secDesc">{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="sectionTitle">📝 Şikayet Merkezi</div>
              <div className="catSelect">
                {["Spam","Fake Hesap","Taciz","Uygunsuz İçerik","Diğer"].map(c => (
                  <button key={c} className="catBtn">{c}</button>
                ))}
              </div>
              <textarea className="textarea" placeholder="Sorununuzu detaylı açıklayın..." />
              <button className="btn btnGold">Şikayeti Gönder</button>
            </div>

            <div className="card">
              <div className="sectionTitle">⭐ Premium Yardım</div>
              <div className="premiumGrid">
                {[
                  { icon:"⭐", text:"Premium nedir?" },
                  { icon:"🌐", text:"Çeviri hakları nasıl çalışır?" },
                  { icon:"🚀", text:"Öne çıkarma nedir?" },
                  { icon:"🔕", text:"Reklamlar nasıl kaldırılır?" },
                ].map(p => (
                  <div key={p.text} className="premCard">
                    <span style={{ fontSize:22, display:'block', marginBottom:8 }}>{p.icon}</span>
                    {p.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="sectionTitle">📋 Topluluk Kuralları</div>
              <div className="rulesList">
                {["Saygılı ol","Fake hesap açma","Spam yapma","+18 içerik paylaşma","Taciz etme"].map(r => (
                  <div key={r} className="ruleItem">
                    <span className="ruleCheck">✓</span><span>{r}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="contactCard">
              <div className="sectionTitle" style={{ justifyContent:'center' }}>📧 İletişim</div>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.4)' }}>Sorununuzu çözemedik mi? Bize ulaşın.</p>
              <div className="contactEmail">info@meylox.com</div>
              <p className="contactNote">Yanıt süresi genellikle 24 saat içindedir.<br />Hafta içi 09:00 - 18:00 arası daha hızlı yanıt alırsınız.</p>
            </div>
          </div>

          <div className="sidePanel">
            <div className="sideCard" style={{ border:'1px solid rgba(34,197,94,0.2)' }}>
              <div className="sideTitle" style={{ color:'#4ade80' }}>Sistem Durumu</div>
              <div>
                <span className="statusDot" />
                <span className="statusText">Tüm sistemler çalışıyor</span>
              </div>
              <div className="divider" />
              <div style={{ fontSize:11, color:'rgba(255,255,255,0.25)' }}>Son kontrol: Az önce</div>
            </div>

            <div className="sideCard">
              <div className="sideTitle">Son Güncellemeler</div>
              {[
                { title:"Meylox v1 Beta", desc:"İlk beta sürümü yayında!" },
                { title:"Güvenlik Güncellemesi", desc:"Profil güvenliği artırıldı." },
                { title:"Yeni Özellik", desc:"Seyahat haritası eklendi." },
              ].map(u => (
                <div key={u.title} className="updateItem">
                  <div className="updateTitle">{u.title}</div>
                  <div>{u.desc}</div>
                </div>
              ))}
            </div>

            <div className="sideCard">
              <div className="sideTitle">👥 Destek Yanıt Süresi</div>
              <div style={{ fontSize:28, fontWeight:700, color:'#d4af37', marginBottom:4 }}>24 Saat</div>
              <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)' }}>Ortalama yanıt süresi</div>
            </div>

            {/* REKLAM ALANI - BETA DÖNEMİNDE GİZLİ
            <div className="ad">REKLAM ALANI<br />300x250</div>
            */}
          </div>
        </div>
      </div>
    </main>
  );
}