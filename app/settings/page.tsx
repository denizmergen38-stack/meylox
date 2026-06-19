import Link from "next/link";

const settingsMenu = [
  { icon: "👤", title: "Hesap", text: "Profil ve temel bilgiler" },
  { icon: "🔒", title: "Güvenlik", text: "Şifre, doğrulama ve 18+" },
  { icon: "🔔", title: "Bildirimler", text: "Mesaj ve etkileşim ayarları" },
  { icon: "🌍", title: "Dil & Bölge", text: "Arayüz dili ve konum" },
  { icon: "🛡️", title: "Gizlilik", text: "Profil görünürlüğü" },
  { icon: "👑", title: "Premium", text: "Öne çıkarma ve reklamsız deneyim" },
];

export default function SettingsPage() {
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
        .layout{display:grid;grid-template-columns:320px 1fr 310px;gap:18px}
        .panel{border:1px solid rgba(216,180,106,.18);border-radius:28px;background:rgba(8,8,8,.82);padding:18px}
        .menu{display:grid;gap:10px;margin-top:16px}
        .menuItem{display:flex;gap:12px;align-items:center;border:1px solid #252525;border-radius:20px;padding:14px;background:#101010}
        .menuItem.active{border-color:#d8b46a;background:linear-gradient(135deg,rgba(216,180,106,.13),#101010)}
        .icon{width:42px;height:42px;border-radius:16px;background:linear-gradient(135deg,#f7dc92,#8d671f);color:#000;display:flex;align-items:center;justify-content:center;font-weight:900}
        .section{border:1px solid #252525;border-radius:24px;padding:18px;background:linear-gradient(135deg,rgba(216,180,106,.06),rgba(12,12,12,.94));margin-bottom:14px}
        .sectionHead{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}
        .grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
        .field{border:1px solid #252525;border-radius:18px;background:#101010;padding:14px}
        .field span{display:block;color:#777;font-size:12px;margin-bottom:7px}
        .input{width:100%;border:0;outline:none;background:transparent;color:white;font-size:15px}
        .switchRow{display:flex;justify-content:space-between;align-items:center;gap:14px;border:1px solid #252525;border-radius:18px;background:#101010;padding:14px;margin-top:10px}
        .switch{width:48px;height:26px;border-radius:999px;background:linear-gradient(135deg,#f3d58d,#c99a39);position:relative;flex-shrink:0}
        .switch:after{content:"";position:absolute;right:4px;top:4px;width:18px;height:18px;border-radius:50%;background:#000}
        .switch.off{background:#333}.switch.off:after{right:auto;left:4px;background:#777}
        .btnRow{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
        .btn{border:0;border-radius:16px;padding:12px 16px;font-weight:900;text-decoration:none;cursor:pointer}
        .primary{background:linear-gradient(135deg,#f3d58d,#c99a39);color:#000}
        .secondary{background:#111;border:1px solid rgba(216,180,106,.28);color:#d8b46a}
        .danger{background:rgba(255,70,70,.08);border:1px solid rgba(255,70,70,.35);color:#ff7777}
        .sideBox{border:1px solid #252525;border-radius:22px;padding:15px;background:#101010;margin-bottom:13px}
        .status{display:flex;align-items:center;gap:10px;margin-top:12px}
        .dot{width:10px;height:10px;border-radius:50%;background:#32d583}
        .ad{border:1px dashed rgba(216,180,106,.35);border-radius:22px;padding:18px;margin:14px 0;background:rgba(216,180,106,.05);text-align:center;color:#d8b46a}
        @media(max-width:1150px){.layout{grid-template-columns:1fr}.grid2{grid-template-columns:1fr}}
        @media(max-width:650px){.top{flex-direction:column;align-items:flex-start;gap:14px}}
      `}</style>

      <section className="top">
        <div>
          <Link href="/dashboard" className="back">← Ana Sayfa</Link>
          <h1>Ayarlar</h1>
          <p className="muted">Hesabını, gizliliğini, bildirimlerini ve premium tercihlerini yönet.</p>
        </div>
        <div className="badge">MEYLOX SETTINGS</div>
      </section>

      <section className="layout">
        <aside className="panel">
          <h2>Ayar Menüleri</h2>
          <p className="muted">Şimdilik görsel ayarlar. Supabase bağlanınca çalışacak.</p>

          <div className="menu">
            {settingsMenu.map((item, i) => (
              <div className={`menuItem ${i === 0 ? "active" : ""}`} key={item.title}>
                <div className="icon">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <section className="panel">
          <div className="section">
            <div className="sectionHead">
              <div>
                <h2>Hesap Bilgileri</h2>
                <p className="muted">Temel kullanıcı bilgileri</p>
              </div>
              <span className="badge">Premium Preview</span>
            </div>

            <div className="grid2">
              <div className="field"><span>Kullanıcı Adı</span><input className="input" value="@blackofficaltr" readOnly /></div>
              <div className="field"><span>E-posta</span><input className="input" value="blackofficaltr@gmail.com" readOnly /></div>
              <div className="field"><span>Ülke</span><input className="input" value="Türkiye" readOnly /></div>
              <div className="field"><span>Şehir</span><input className="input" value="Kayseri" readOnly /></div>
            </div>

            <div className="btnRow">
              <Link href="/edit-profile" className="btn primary">Profili Düzenle</Link>
              <button className="btn secondary">Bilgileri Güncelle</button>
            </div>
          </div>

          <div className="section">
            <h2>Güvenlik</h2>
            <p className="muted">Şifre, doğrulama ve yaş güvenliği</p>

            <div className="switchRow">
              <div><b>E-posta Doğrulama</b><p className="muted">Doğrulama bekliyor</p></div>
              <div className="switch off"></div>
            </div>

            <div className="switchRow">
              <div><b>18+ Durumu</b><p className="muted">18 yaş altı hesap açamaz</p></div>
              <div className="switch"></div>
            </div>

            <div className="switchRow">
              <div><b>Şifre Güvenliği</b><p className="muted">Şifre değiştirme Supabase sonrası aktif olacak</p></div>
              <button className="btn secondary">Şifre Değiştir</button>
            </div>
          </div>

          <div className="section">
            <h2>Bildirimler</h2>
            <p className="muted">Hangi hareketlerde bildirim almak istediğini seç</p>

            <div className="switchRow"><div><b>Mesaj Bildirimleri</b><p className="muted">Yeni mesaj geldiğinde haber ver</p></div><div className="switch"></div></div>
            <div className="switchRow"><div><b>Arkadaşlık İstekleri</b><p className="muted">Yeni istek geldiğinde bildir</p></div><div className="switch"></div></div>
            <div className="switchRow"><div><b>Profil Ziyaretleri</b><p className="muted">Profilin görüntülendiğinde bildir</p></div><div className="switch"></div></div>
            <div className="switchRow"><div><b>Topluluk Etkileşimleri</b><p className="muted">Beğeni, yorum ve paylaşım hareketleri</p></div><div className="switch"></div></div>
          </div>

          <div className="section">
            <h2>Gizlilik</h2>
            <p className="muted">Profilin ve iletişim tercihlerin</p>

            <div className="switchRow"><div><b>Profil Görünürlüğü</b><p className="muted">Profilin keşfet alanında görünsün</p></div><div className="switch"></div></div>
            <div className="switchRow"><div><b>Son Görülme</b><p className="muted">Çevrimiçi durumun görünsün</p></div><div className="switch"></div></div>
            <div className="switchRow"><div><b>Mesaj Alma</b><p className="muted">Sadece arkadaşlardan mesaj al</p></div><div className="switch off"></div></div>
          </div>

          <div className="section">
            <h2>Hesap Yönetimi</h2>
            <p className="muted">Bu alanlar Supabase bağlanınca gerçek işlem yapacak.</p>

            <div className="btnRow">
              <button className="btn secondary">Hesabı Dondur</button>
              <button className="btn danger">Hesabı Sil</button>
            </div>
          </div>
        </section>

        <aside className="panel">
          <div className="sideBox">
            <h3>Hesap Durumu</h3>
            <div className="status"><span className="dot"></span><div><b>Aktif</b><p className="muted">Premium Preview</p></div></div>
            <div className="status"><span className="dot"></span><div><b>18+ Aktif</b><p className="muted">Çocuk güvenliği korunur</p></div></div>
          </div>

          <div className="sideBox">
            <h3>Premium</h3>
            <p className="muted">Reklam azaltma, gelişmiş filtreler, daha fazla çeviri hakkı ve öne çıkarma ileride burada yönetilecek.</p>
            <div className="btnRow"><button className="btn primary">Premium'a Geç</button></div>
          </div>

          <div className="ad">REKLAM ALANI<br />300x250</div>

          <div className="sideBox">
            <h3>Güvenlik Notu</h3>
            <p className="muted">Premium kullanıcılar da kurallardan muaf değildir. Taciz, spam, fake hesap ve +18 içerik yasaktır.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}