"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../supabase";

const menuItems = [
  { icon: "🏠", label: "Ana Sayfa", href: "/dashboard" },
  { icon: "👤", label: "Profilim", href: "/profile" },
  { icon: "💬", label: "Mesajlar", href: "/messages" },
  { icon: "🔍", label: "Keşfet", href: "/search" },
  { icon: "👥", label: "Arkadaşlar", href: "/friends" },
  { icon: "🔔", label: "Bildirimler", href: "/notifications" },
  { icon: "⚙️", label: "Ayarlar", href: "/settings" },
];

export default function DashboardPage() {
  const [username, setUsername] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = "/login";
        return;
      }
      setEmail(user.email || "");
      const { data: profile } = await supabase
        .from("profiles")
        .select("username, country")
        .eq("id", user.id)
        .single();
      if (profile) {
        setUsername(profile.username || "");
        setCountry(profile.country || "");
      }
    };
    getUser();
  }, []);

  const avatarLetter = username ? username[0].toUpperCase() : "?";
  const displayName = username || email || "Kullanıcı";

  return (
    <main className="page">
      <style>{`
        *{box-sizing:border-box}
        body{margin:0}
        .page{min-height:100vh;background:radial-gradient(circle at 80% 15%,rgba(212,175,55,.16),transparent 35%),radial-gradient(circle at 20% 85%,rgba(37,99,235,.10),transparent 35%),#050505;color:white;font-family:Arial,sans-serif}
        .layout{max-width:1500px;margin:0 auto;padding:34px;display:grid;grid-template-columns:280px 1fr 330px;gap:24px}
        .side,.card,.right-card{border:1px solid rgba(255,255,255,.09);background:rgba(8,8,8,.78);border-radius:28px;box-shadow:0 30px 90px rgba(0,0,0,.35)}
        .side{min-height:calc(100vh - 68px);padding:24px;position:sticky;top:34px}
        .logo{color:#d4af37;text-decoration:none;font-size:28px;font-weight:900;letter-spacing:5px;display:block;margin-bottom:28px}
        .profile{text-align:center;padding:20px 10px 24px;border-bottom:1px solid rgba(255,255,255,.08);margin-bottom:18px}
        .avatar,.mini-avatar{border-radius:50%;background:linear-gradient(135deg,#d4af37,#f8d875);display:grid;place-items:center;color:#050505;font-weight:900}
        .avatar{width:96px;height:96px;margin:0 auto 14px;font-size:38px}
        .mini-avatar{width:42px;height:42px}
        .name{font-size:20px;font-weight:900}
        .meta{color:rgba(255,255,255,.48);font-size:13px;margin-top:6px}
        .premium{display:inline-block;margin-top:12px;padding:8px 12px;border-radius:999px;color:#d4af37;background:rgba(212,175,55,.10);border:1px solid rgba(212,175,55,.20);font-size:12px;font-weight:800}
        .menu{display:grid;gap:9px}
        .menu a{color:rgba(255,255,255,.72);text-decoration:none;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;border:1px solid transparent;font-size:14px}
        .menu a:hover,.menu .active{color:white;background:rgba(212,175,55,.08);border-color:rgba(212,175,55,.18)}
        .content{display:grid;gap:24px}
        .topbar{display:flex;align-items:center;justify-content:space-between;gap:20px}
        .hello{padding:30px;border-radius:30px;border:1px solid rgba(212,175,55,.16);background:radial-gradient(circle at 80% 20%,rgba(212,175,55,.16),transparent 35%),rgba(8,8,8,.72);flex:1}
        .hello small{color:#d4af37;letter-spacing:4px;font-weight:900}
        .hello h1{margin:12px 0;font-size:44px;line-height:1.1}
        .hello span{color:#d4af37}
        .hello p{margin:0;color:rgba(255,255,255,.58);line-height:1.7}
        .logout{color:white;text-decoration:none;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:12px 18px;white-space:nowrap}
        .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
        .stat{padding:20px;border-radius:24px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);text-decoration:none;color:white;display:block;transition:.25s}
        .stat:hover{border-color:rgba(212,175,55,.32);transform:translateY(-3px)}
        .number{color:#d4af37;font-size:34px;font-weight:900}
        .label{color:rgba(255,255,255,.52);margin-top:6px;font-size:13px}
        .actions{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
        .action{padding:20px;border-radius:24px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);text-decoration:none;color:white;transition:.25s}
        .action:hover{transform:translateY(-4px);border-color:rgba(212,175,55,.32)}
        .action div{font-size:26px;margin-bottom:10px}
        .action strong{display:block;color:#d4af37}
        .action span{color:rgba(255,255,255,.48);font-size:12px}
        .card{padding:26px}
        .section-title{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
        .section-title h2{margin:0;color:#d4af37;font-size:18px}
        .section-title span{color:rgba(255,255,255,.38);font-size:13px}
        .empty-state{border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02);border-radius:18px;padding:32px;text-align:center;color:rgba(255,255,255,.35);font-size:14px;line-height:1.7}
        .post{border:1px solid rgba(255,255,255,.08);background:#080808;border-radius:22px;padding:16px;margin-top:12px}
        .post-head,.person-info{display:flex;align-items:center;gap:12px}
        .post-name,.person-name{font-weight:800}
        .post-country,.person-meta{color:rgba(255,255,255,.45);font-size:12px}
        .post-text{color:rgba(255,255,255,.62);line-height:1.7;font-size:14px}
        .right{display:grid;gap:24px}
        .right-card{padding:24px}
        .right-card h3{color:#d4af37;margin:0 0 16px}
        .person{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.07)}
        .person:last-child{border-bottom:0}
        .small-btn{color:#050505;background:#d4af37;border:0;padding:8px 10px;border-radius:999px;font-weight:900;font-size:12px;cursor:pointer}
        .notice{padding:14px;border-radius:18px;background:rgba(212,175,55,.07);border:1px solid rgba(212,175,55,.16);color:rgba(255,255,255,.65);line-height:1.6;font-size:13px;margin-top:12px}
        @media(max-width:1200px){.layout{grid-template-columns:260px 1fr}.right{grid-column:1/-1;grid-template-columns:repeat(2,1fr)}}
        @media(max-width:850px){.layout{grid-template-columns:1fr;padding:20px}.side{min-height:auto;position:relative;top:0}.stats,.actions{grid-template-columns:repeat(2,1fr)}.right{grid-template-columns:1fr}.hello h1{font-size:34px}}
      `}</style>

      <div className="layout">
        <aside className="side">
          <Link href="/" className="logo">MEYLOX</Link>

          <div className="profile">
            <div className="avatar">{avatarLetter}</div>
            <div className="name">{displayName}</div>
            <div className="meta">{country || "Meylox Üyesi"}</div>
            <div className="premium">Premium Preview</div>
          </div>

          <nav className="menu">
            {menuItems.map((item) => (
              <Link key={item.label} href={item.href} className={item.label === "Ana Sayfa" ? "active" : ""}>
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <section className="content">
          <div className="topbar">
            <div className="hello">
              <small>ANA SAYFA</small>
              <h1>Hoşgeldin, <span>{displayName}.</span></h1>
              <p>Burası Meylox ana panelin. Profilini tamamla, yeni insanları keşfet, mesajlarını takip et ve global topluluğa hazır ol.</p>
            </div>
            <Link href="/" className="logout">← Vitrine Dön</Link>
          </div>

          <div className="stats">
            <Link href="/friends" className="stat">
              <div className="number">0</div>
              <div className="label">Arkadaş</div>
            </Link>
            <Link href="/messages" className="stat">
              <div className="number">0</div>
              <div className="label">Yeni Mesaj</div>
            </Link>
            <Link href="/notifications" className="stat">
              <div className="number">0</div>
              <div className="label">Bildirim</div>
            </Link>
            <Link href="/edit-profile" className="stat">
              <div className="number">0%</div>
              <div className="label">Profil Tamamlandı</div>
            </Link>
          </div>

          <div className="actions">
            <Link href="/profile" className="action"><div>👤</div><strong>Profilim</strong><span>Profil bilgilerini düzenle.</span></Link>
            <Link href="/friends" className="action"><div>👥</div><strong>Arkadaşlar</strong><span>Bağlantılarını yönet.</span></Link>
            <Link href="/messages" className="action"><div>💬</div><strong>Mesajlar</strong><span>Sohbetlerini takip et.</span></Link>
            <Link href="/notifications" className="action"><div>🔔</div><strong>Bildirimler</strong><span>Son hareketleri gör.</span></Link>
          </div>

          <div className="card">
            <div className="section-title">
              <h2>Son Aktiviteler</h2>
              <span>Canlı önizleme</span>
            </div>
            <div className="empty-state">
              Henüz aktivite yok. Yeni bağlantılar, mesajlar ve profil hareketleri burada görünecek.
            </div>
          </div>

          <div className="card">
            <div className="section-title">
              <h2>Topluluk Akışı</h2>
              <span>Örnek görünüm</span>
            </div>
            {[
              ["M", "Maria", "🇪🇸 İspanya • İngilizce öğreniyor", "Türkçe öğreniyorum. Yeni arkadaşlar edinmek ve kültür paylaşımı yapmak istiyorum."],
              ["K", "Kenji", "🇯🇵 Japonya • Kültür paylaşımı", "İngilizce pratiği yapmak ve farklı ülkelerden insanlarla tanışmak istiyorum."],
              ["S", "Sofia", "🇧🇷 Brezilya • Global arkadaşlık", "Dünyanın farklı kültürlerinden insanlarla saygılı ve güvenli sohbetler kurmak isterim."],
            ].map((p) => (
              <div className="post" key={p[1]}>
                <div className="post-head">
                  <div className="mini-avatar">{p[0]}</div>
                  <div>
                    <div className="post-name">{p[1]}</div>
                    <div className="post-country">{p[2]}</div>
                  </div>
                </div>
                <div className="post-text">{p[3]}</div>
              </div>
            ))}
          </div>
        </section>

        <aside className="right">
          <div className="right-card">
            <h3>Önerilen Kişiler</h3>
            {[
              ["A", "Ana", "🇪🇸 İspanya"],
              ["L", "Lina", "🇩🇪 Almanya"],
              ["Y", "Yuki", "🇯🇵 Japonya"],
            ].map((p) => (
              <div className="person" key={p[1]}>
                <div className="person-info">
                  <div className="mini-avatar">{p[0]}</div>
                  <div>
                    <div className="person-name">{p[1]}</div>
                    <div className="person-meta">{p[2]}</div>
                  </div>
                </div>
                <button className="small-btn">Ekle</button>
              </div>
            ))}
          </div>

          <div className="right-card">
            <h3>Aktivite Özeti</h3>
            <div className="notice" style={{ textAlign:'center', color:'rgba(255,255,255,.35)' }}>
              Henüz aktivite yok.
            </div>
          </div>

          <div className="right-card">
            <h3>Güvenlik</h3>
            <div className="notice">
              18+ kontrol aktif. Taciz, spam, fake hesap ve +18 içerik yasaktır.
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}