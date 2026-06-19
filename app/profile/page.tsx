"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../supabase";

const gallery = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=80",
];

interface Profile {
  username: string | null;
  country: string | null;
  city: string | null;
  bio: string | null;
  native_language: string | null;
  learning_language: string | null;
  interests: string[] | null;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("username", "ra")
        .maybeSingle();

      if (error) {
        console.log("Profil çekme hatası:", error);
      }

      console.log("profile verisi:", data);

      setProfile(data ?? null);
      setLoading(false);
    }

    loadProfile();
  }, []);

  const displayName = profile?.username || "Kullanıcı";
  const displayUsername = profile?.username ? `@${profile.username}` : "@kullanici";
  const avatarLetter = displayName.charAt(0).toUpperCase();
  const country = profile?.country || "-";
  const city = profile?.city || "-";
  const bio = profile?.bio || "Henüz hakkımda bilgisi eklenmedi.";
  const nativeLang = profile?.native_language || "-";
  const learningLang = profile?.learning_language || "-";
  const interests: string[] = profile?.interests || [];

  return (
    <main className="profile-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap');

        .profile-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at 78% 18%, rgba(212,175,55,.15), transparent 34%),
            radial-gradient(circle at 18% 82%, rgba(37,99,235,.10), transparent 34%),
            #050505;
          color: white;
          font-family: 'Poppins', sans-serif;
        }

        .wrap { max-width: 1400px; margin: 0 auto; padding: 36px; }

        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .logo {
          font-family: 'Cinzel', serif;
          color: #d4af37;
          text-decoration: none;
          font-size: 34px;
          font-weight: 700;
          letter-spacing: 6px;
        }

        .back {
          color: white;
          text-decoration: none;
          border: 1px solid rgba(255,255,255,.14);
          padding: 12px 20px;
          border-radius: 14px;
        }

        .cover {
          height: 260px;
          border-radius: 34px;
          border: 1px solid rgba(212,175,55,.18);
          background:
            linear-gradient(to top, rgba(0,0,0,.76), rgba(0,0,0,.18)),
            url("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80");
          background-size: cover;
          background-position: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 30px 90px rgba(0,0,0,.35);
        }

        .cover-title { position: absolute; left: 34px; bottom: 28px; }
        .cover-title small { color: #d4af37; letter-spacing: 4px; font-weight: 700; }
        .cover-title h1 { margin: 10px 0 0; font-size: 42px; }

        .grid {
          display: grid;
          grid-template-columns: 360px 1fr;
          gap: 24px;
          margin-top: 24px;
        }

        .card {
          background: rgba(8,8,8,.82);
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 28px;
          box-shadow: 0 28px 80px rgba(0,0,0,.32);
        }

        .profile-card { padding: 28px; text-align: center; }

        .avatar {
          width: 130px;
          height: 130px;
          border-radius: 50%;
          margin: -92px auto 16px;
          background: linear-gradient(135deg,#d4af37,#f8d875);
          display: grid;
          place-items: center;
          color: #050505;
          font-size: 52px;
          font-weight: 900;
          border: 6px solid #050505;
          box-shadow: 0 0 45px rgba(212,175,55,.28);
          position: relative;
          z-index: 2;
        }

        .skeleton {
          background: linear-gradient(90deg, rgba(255,255,255,.05) 25%, rgba(255,255,255,.10) 50%, rgba(255,255,255,.05) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
          border-radius: 10px;
          height: 18px;
          margin: 8px auto;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .name { font-size: 26px; font-weight: 800; }
        .username { color: rgba(255,255,255,.45); margin-top: 6px; }

        .status {
          display: inline-block;
          margin-top: 16px;
          padding: 8px 14px;
          border-radius: 999px;
          color: #d4af37;
          background: rgba(212,175,55,.10);
          border: 1px solid rgba(212,175,55,.22);
          font-size: 12px;
          font-weight: 700;
        }

        .info-list { margin-top: 26px; display: grid; gap: 12px; text-align: left; }

        .info {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 14px;
          border-radius: 16px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.07);
        }

        .info span { color: rgba(255,255,255,.45); font-size: 13px; }
        .info strong { color: white; font-size: 13px; text-align: right; }

        .edit-btn {
          display: block;
          margin-top: 22px;
          text-decoration: none;
          color: #050505;
          background: linear-gradient(135deg,#d4af37,#f8d875);
          padding: 14px;
          border-radius: 16px;
          font-weight: 800;
        }

        .main { display: grid; gap: 24px; }

        .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }

        .stat {
          padding: 20px;
          border-radius: 22px;
          background: rgba(8,8,8,.82);
          border: 1px solid rgba(255,255,255,.09);
        }

        .stat strong { color: #d4af37; font-size: 28px; display: block; }
        .stat span { color: rgba(255,255,255,.48); font-size: 13px; }

        .panel { padding: 28px; }
        .panel h2 { color: #d4af37; margin: 0 0 16px; font-size: 22px; }
        .bio { color: rgba(255,255,255,.66); line-height: 1.8; margin: 0; }

        .two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }

        .language { display: grid; gap: 12px; }

        .lang-row {
          padding: 14px;
          border-radius: 16px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.07);
        }

        .lang-top { display: flex; justify-content: space-between; margin-bottom: 10px; }
        .level { color: #d4af37; font-size: 13px; font-weight: 700; }

        .bar { height: 8px; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }
        .bar span { display: block; height: 100%; background: linear-gradient(90deg,#d4af37,#f8d875); border-radius: 999px; }

        .chips { display: flex; flex-wrap: wrap; gap: 10px; }

        .chip {
          padding: 10px 14px;
          border-radius: 999px;
          background: rgba(212,175,55,.08);
          border: 1px solid rgba(212,175,55,.18);
          color: rgba(255,255,255,.78);
          font-size: 13px;
        }

        .empty-chip { color: rgba(255,255,255,.35); font-size: 13px; }

        .gallery { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }

        .photo {
          height: 140px;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.09);
          background: #111;
        }

        .photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: brightness(.82) contrast(1.05);
          transition: .35s;
        }

        .photo:hover img { transform: scale(1.05); filter: brightness(.95) contrast(1.08); }

        .progress {
          margin-top: 18px;
          padding: 18px;
          border-radius: 20px;
          background: rgba(212,175,55,.06);
          border: 1px solid rgba(212,175,55,.16);
        }

        .progress-head {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          color: rgba(255,255,255,.75);
        }

        @media(max-width: 950px) {
          .grid { grid-template-columns: 1fr; }
          .two, .stats, .gallery { grid-template-columns: 1fr 1fr; }
          .avatar { margin-top: -70px; }
          .cover-title h1 { font-size: 32px; }
        }
      `}</style>

      <div className="wrap">
        <div className="topbar">
          <Link href="/" className="logo">MEYLOX</Link>
          <Link href="/dashboard" className="back">← Dashboard</Link>
        </div>

        <section className="cover">
          <div className="cover-title">
            <small>PROFILE</small>
            <h1>Global Profil Alanı</h1>
          </div>
        </section>

        <section className="grid">
          <aside className="card profile-card">
            <div className="avatar">{loading ? "…" : avatarLetter}</div>

            {loading ? (
              <>
                <div className="skeleton" style={{ width: "60%" }} />
                <div className="skeleton" style={{ width: "40%", height: "14px" }} />
              </>
            ) : (
              <>
                <div className="name">{displayName}</div>
                <div className="username">{displayUsername}</div>
              </>
            )}

            <div className="status">Profile Preview</div>

            <div className="info-list">
              <div className="info">
                <span>Ülke</span>
                <strong>{loading ? "…" : country}</strong>
              </div>
              <div className="info">
                <span>Şehir</span>
                <strong>{loading ? "…" : city}</strong>
              </div>
              <div className="info">
                <span>Yaş</span>
                <strong>18+</strong>
              </div>
              <div className="info">
                <span>Durum</span>
                <strong>Aktif</strong>
              </div>
            </div>

            <div className="progress">
              <div className="progress-head">
                <span>Profil Gücü</span>
                <strong>72%</strong>
              </div>
              <div className="bar">
                <span style={{ width: "72%" }}></span>
              </div>
            </div>

            <Link href="/edit-profile" className="edit-btn">
              Profili Düzenle
            </Link>
          </aside>

          <div className="main">
            <div className="stats">
              <div className="stat">
                <strong>0</strong>
                <span>Arkadaş</span>
              </div>
              <div className="stat">
                <strong>0</strong>
                <span>Mesaj</span>
              </div>
              <div className="stat">
                <strong>{loading ? "…" : interests.length}</strong>
                <span>İlgi Alanı</span>
              </div>
              <div className="stat">
                <strong>
                  {loading
                    ? "…"
                    : (nativeLang !== "-" ? 1 : 0) +
                      (learningLang !== "-" ? 1 : 0)}
                </strong>
                <span>Dil</span>
              </div>
            </div>

            <div className="card panel">
              <h2>Hakkımda</h2>
              <p className="bio">{loading ? "Yükleniyor…" : bio}</p>
            </div>

            <div className="two">
              <div className="card panel">
                <h2>Diller</h2>
                <div className="language">
                  {loading ? (
                    <>
                      <div className="skeleton" />
                      <div className="skeleton" />
                    </>
                  ) : (
                    <>
                      <div className="lang-row">
                        <div className="lang-top">
                          <span>{nativeLang}</span>
                          <span className="level">Ana Dil</span>
                        </div>
                        <div className="bar">
                          <span style={{ width: "100%" }}></span>
                        </div>
                      </div>

                      {learningLang !== "-" && (
                        <div className="lang-row">
                          <div className="lang-top">
                            <span>{learningLang}</span>
                            <span className="level">Öğreniyor</span>
                          </div>
                          <div className="bar">
                            <span style={{ width: "45%" }}></span>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div className="card panel">
                <h2>İlgi Alanları</h2>
                <div className="chips">
                  {loading ? (
                    <div className="skeleton" style={{ width: "80%" }} />
                  ) : interests.length > 0 ? (
                    interests.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))
                  ) : (
                    <span className="empty-chip">
                      Henüz ilgi alanı eklenmedi.
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="card panel">
              <h2>Fotoğraf Galerisi</h2>
              <div className="gallery">
                {gallery.map((photo) => (
                  <div className="photo" key={photo}>
                    <img src={photo} alt="Meylox profil fotoğrafı" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}