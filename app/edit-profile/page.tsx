"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../supabase";

type ProfileForm = {
  username: string;
  display_name: string;
  country: string;
  city: string;
  gender: string;
  bio: string;
  native_language: string;
  learning_language: string;
};

const emptyForm: ProfileForm = {
  username: "",
  display_name: "",
  country: "Türkiye",
  city: "",
  gender: "Belirtmek istemiyorum",
  bio: "",
  native_language: "Türkçe",
  learning_language: "English",
};

export default function EditProfilePage() {
  const [form, setForm] = useState<ProfileForm>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function updateField(field: keyof ProfileForm, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("username", "ra")
        .maybeSingle();

      console.log("EDIT PROFILE DATA:", data);
      console.log("EDIT PROFILE ERROR:", error);

      if (data) {
        setForm({
          username: data.username ?? "ra",
          display_name: data.display_name ?? data.full_name ?? data.name ?? "",
          country: data.country ?? "Türkiye",
          city: data.city ?? "",
          gender: data.gender ?? "Belirtmek istemiyorum",
          bio: data.bio ?? "",
          native_language: data.native_language ?? "Türkçe",
          learning_language: data.learning_language ?? "English",
        });
      } else {
        setForm({
          ...emptyForm,
          username: "ra",
        });
      }

      setLoading(false);
    }

    loadProfile();
  }, []);

  async function saveProfile() {
    setSaving(true);
    setMessage("");

    const { error } = await supabase
      .from("profiles")
      .update({
        username: form.username,
        country: form.country,
        city: form.city,
        gender: form.gender,
        bio: form.bio,
        native_language: form.native_language,
        learning_language: form.learning_language,
      })
      .eq("username", "ra");

    if (error) {
      console.log("KAYIT HATASI:", error);
      setMessage("❌ Kayıt olmadı. Console hatasına bakacağız.");
    } else {
      setMessage("✅ Profil kaydedildi. Profile sayfasını yenile.");
    }

    setSaving(false);
  }

  const avatarLetter = form.username ? form.username.charAt(0).toUpperCase() : "D";

  return (
    <main className="edit-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap');

        .edit-page{
          min-height:100vh;
          background:
            radial-gradient(circle at 78% 18%, rgba(212,175,55,.15), transparent 34%),
            radial-gradient(circle at 18% 82%, rgba(37,99,235,.10), transparent 34%),
            #050505;
          color:white;
          font-family:'Poppins',sans-serif;
        }

        .wrap{
          max-width:1300px;
          margin:0 auto;
          padding:36px;
        }

        .topbar{
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:32px;
        }

        .logo{
          font-family:'Cinzel',serif;
          color:#d4af37;
          text-decoration:none;
          font-size:34px;
          font-weight:700;
          letter-spacing:6px;
        }

        .back{
          color:white;
          text-decoration:none;
          border:1px solid rgba(255,255,255,.14);
          padding:12px 20px;
          border-radius:14px;
        }

        .hero{
          padding:34px;
          border-radius:30px;
          border:1px solid rgba(212,175,55,.18);
          background:
            radial-gradient(circle at 80% 20%, rgba(212,175,55,.16), transparent 35%),
            rgba(8,8,8,.82);
          margin-bottom:24px;
        }

        .hero small{
          color:#d4af37;
          letter-spacing:4px;
          font-weight:800;
        }

        .hero h1{
          margin:12px 0 10px;
          font-size:42px;
        }

        .hero p{
          margin:0;
          color:rgba(255,255,255,.58);
          line-height:1.8;
        }

        .grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:24px;
        }

        .card{
          background:rgba(8,8,8,.82);
          border:1px solid rgba(255,255,255,.09);
          border-radius:28px;
          padding:26px;
          box-shadow:0 28px 80px rgba(0,0,0,.32);
        }

        .card h2{
          color:#d4af37;
          margin:0 0 18px;
          font-size:22px;
        }

        .upload-box{
          border:1px dashed rgba(212,175,55,.35);
          border-radius:24px;
          background:rgba(212,175,55,.06);
          padding:26px;
          text-align:center;
        }

        .avatar-preview{
          width:120px;
          height:120px;
          border-radius:50%;
          margin:0 auto 16px;
          background:linear-gradient(135deg,#d4af37,#f8d875);
          display:grid;
          place-items:center;
          color:#050505;
          font-size:50px;
          font-weight:900;
          box-shadow:0 0 45px rgba(212,175,55,.25);
        }

        .cover-preview{
          height:150px;
          border-radius:22px;
          margin-bottom:16px;
          background:
            linear-gradient(to top, rgba(0,0,0,.65), rgba(0,0,0,.15)),
            url("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80");
          background-size:cover;
          background-position:center;
          border:1px solid rgba(255,255,255,.10);
        }

        .ghost-btn{
          display:inline-block;
          margin-top:12px;
          border:1px solid rgba(212,175,55,.35);
          background:rgba(212,175,55,.10);
          color:#d4af37;
          padding:12px 18px;
          border-radius:14px;
          font-weight:800;
          cursor:not-allowed;
        }

        .hint{
          margin-top:12px;
          color:rgba(255,255,255,.45);
          font-size:13px;
          line-height:1.6;
        }

        .form{
          display:grid;
          gap:14px;
        }

        .row{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:14px;
        }

        label{
          display:grid;
          gap:8px;
          color:rgba(255,255,255,.65);
          font-size:13px;
        }

        input, select, textarea{
          width:100%;
          box-sizing:border-box;
          border:1px solid rgba(255,255,255,.10);
          background:rgba(255,255,255,.045);
          color:white;
          border-radius:16px;
          padding:14px 16px;
          font-family:'Poppins',sans-serif;
          outline:none;
        }

        textarea{
          min-height:130px;
          resize:vertical;
        }

        option{
          background:#111;
        }

        .chips{
          display:flex;
          flex-wrap:wrap;
          gap:10px;
        }

        .chip{
          padding:10px 14px;
          border-radius:999px;
          border:1px solid rgba(212,175,55,.20);
          background:rgba(212,175,55,.08);
          color:rgba(255,255,255,.78);
          font-size:13px;
        }

        .security{
          display:grid;
          gap:12px;
        }

        .security-item{
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:15px;
          border-radius:18px;
          background:rgba(255,255,255,.035);
          border:1px solid rgba(255,255,255,.08);
        }

        .security-item span{
          color:rgba(255,255,255,.55);
          font-size:13px;
        }

        .ok{
          color:#d4af37;
          font-weight:800;
        }

        .danger{
          color:#ff7676;
          font-weight:800;
        }

        .actions{
          margin-top:24px;
          display:flex;
          justify-content:flex-end;
          align-items:center;
          gap:14px;
          flex-wrap:wrap;
        }

        .save{
          border:0;
          color:#050505;
          background:linear-gradient(135deg,#d4af37,#f8d875);
          padding:14px 22px;
          border-radius:16px;
          font-weight:900;
          cursor:pointer;
        }

        .save:disabled{
          opacity:.6;
          cursor:not-allowed;
        }

        .cancel{
          color:white;
          text-decoration:none;
          border:1px solid rgba(255,255,255,.14);
          padding:14px 22px;
          border-radius:16px;
        }

        .message{
          color:#d4af37;
          font-weight:800;
          margin-right:auto;
        }

        .full{
          grid-column:1 / -1;
        }

        @media(max-width:900px){
          .grid,.row{
            grid-template-columns:1fr;
          }

          .hero h1{
            font-size:32px;
          }

          .wrap{
            padding:24px;
          }
        }
      `}</style>

      <div className="wrap">
        <div className="topbar">
          <Link href="/" className="logo">MEYLOX</Link>
          <Link href="/profile" className="back">← Profile</Link>
        </div>

        <section className="hero">
          <small>EDIT PROFILE</small>
          <h1>Profilini düzenle</h1>
          <p>
            Bu ekran artık Supabase&apos;ten profil bilgilerini çeker ve
            Değişiklikleri Kaydet butonuyla profiles tablosuna yazar.
          </p>
        </section>

        <section className="grid">
          <div className="card">
            <h2>Profil Fotoğrafı</h2>
            <div className="upload-box">
              <div className="avatar-preview">{loading ? "…" : avatarLetter}</div>
              <button className="ghost-btn" type="button">📷 Fotoğraf Değiştir</button>
              <div className="hint">
                Fotoğraf yükleme sonraki aşamada Supabase Storage ile bağlanacak.
              </div>
            </div>
          </div>

          <div className="card">
            <h2>Kapak Fotoğrafı</h2>
            <div className="upload-box">
              <div className="cover-preview"></div>
              <button className="ghost-btn" type="button">🖊️ Kapak Değiştir</button>
              <div className="hint">
                Kapak yükleme sonraki aşamada Supabase Storage ile bağlanacak.
              </div>
            </div>
          </div>

          <div className="card full">
            <h2>Temel Bilgiler</h2>
            <div className="form">
              <div className="row">
                <label>
                  Kullanıcı Adı
                  <input
                    value={form.username}
                    onChange={(e) => updateField("username", e.target.value)}
                    disabled={loading}
                  />
                </label>

                <label>
                  Görünen İsim
                  <input
                    value={form.display_name}
                    onChange={(e) => updateField("display_name", e.target.value)}
                    disabled={loading}
                    placeholder="Şimdilik veritabanına yazılmıyor"
                  />
                </label>
              </div>

              <div className="row">
                <label>
                  Ülke
                  <select
                    value={form.country}
                    onChange={(e) => updateField("country", e.target.value)}
                    disabled={loading}
                  >
                    <option>Türkiye</option>
                    <option>Germany</option>
                    <option>France</option>
                    <option>Japan</option>
                    <option>Brazil</option>
                    <option>Thailand</option>
                    <option>Indonesia</option>
                    <option>Philippines</option>
                  </select>
                </label>

                <label>
                  Şehir
                  <input
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    disabled={loading}
                    placeholder="Şehir gir"
                  />
                </label>
              </div>

              <div className="row">
                <label>
                  Cinsiyet
                  <select
                    value={form.gender}
                    onChange={(e) => updateField("gender", e.target.value)}
                    disabled={loading}
                  >
                    <option>Belirtmek istemiyorum</option>
                    <option>Erkek</option>
                    <option>Kadın</option>
                  </select>
                </label>

                <label>
                  Yaş Durumu
                  <input value="18+" disabled />
                </label>
              </div>

              <label>
                Hakkımda
                <textarea
                  value={form.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  disabled={loading}
                  placeholder="Kendinden bahset..."
                />
              </label>
            </div>
          </div>

          <div className="card">
            <h2>Diller</h2>
            <div className="form">
              <label>
                Konuştuğun Dil
                <select
                  value={form.native_language}
                  onChange={(e) => updateField("native_language", e.target.value)}
                  disabled={loading}
                >
                  <option>Türkçe</option>
                  <option>Turkish</option>
                  <option>English</option>
                  <option>Deutsch</option>
                  <option>Français</option>
                  <option>日本語</option>
                  <option>Português</option>
                </select>
              </label>

              <label>
                Öğrenmek İstediğin Dil
                <select
                  value={form.learning_language}
                  onChange={(e) => updateField("learning_language", e.target.value)}
                  disabled={loading}
                >
                  <option>English</option>
                  <option>Deutsch</option>
                  <option>Français</option>
                  <option>日本語</option>
                  <option>Português</option>
                  <option>Español</option>
                </select>
              </label>

              <div className="hint">
                Şimdilik tek ana dil ve tek öğrenilen dil kaydediyoruz.
              </div>
            </div>
          </div>

          <div className="card">
            <h2>İlgi Alanları</h2>
            <div className="chips">
              <span className="chip">Dil Öğrenme</span>
              <span className="chip">Kültür</span>
              <span className="chip">Müzik</span>
              <span className="chip">Seyahat</span>
              <span className="chip">Global Arkadaşlık</span>
              <span className="chip">+ Yeni İlgi Alanı</span>
            </div>

            <div className="hint">
              İlgi alanları sonraki aşamada düzenlenebilir yapılacak.
            </div>
          </div>

          <div className="card">
            <h2>Hesap Güvenliği</h2>
            <div className="security">
              <div className="security-item">
                <div>
                  <strong>E-posta Doğrulama</strong>
                  <br />
                  <span>Hesap güvenliği için gerekli.</span>
                </div>
                <div className="danger">Bekliyor</div>
              </div>

              <div className="security-item">
                <div>
                  <strong>18+ Doğrulama</strong>
                  <br />
                  <span>Platform yalnızca 18 yaş üzeridir.</span>
                </div>
                <div className="ok">Aktif</div>
              </div>

              <div className="security-item">
                <div>
                  <strong>Şifre Güvenliği</strong>
                  <br />
                  <span>Güçlü şifre kullanılması önerilir.</span>
                </div>
                <div className="ok">İyi</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2>Profil Güvenliği</h2>
            <div className="security">
              <div className="security-item">
                <div>
                  <strong>Profil Görünürlüğü</strong>
                  <br />
                  <span>Profilin keşfet bölümünde görünebilir.</span>
                </div>
                <div className="ok">Açık</div>
              </div>

              <div className="security-item">
                <div>
                  <strong>Engelle / Raporla Sistemi</strong>
                  <br />
                  <span>Başka kullanıcı profillerinde aktif olacak.</span>
                </div>
                <div className="ok">Hazır</div>
              </div>

              <div className="security-item">
                <div>
                  <strong>Moderasyon</strong>
                  <br />
                  <span>Şikayet edilen hesaplar incelenebilir.</span>
                </div>
                <div className="ok">Planlandı</div>
              </div>
            </div>
          </div>
        </section>

        <div className="actions">
          {message && <div className="message">{message}</div>}
          <Link href="/profile" className="cancel">İptal</Link>
          <button
            className="save"
            type="button"
            onClick={saveProfile}
            disabled={loading || saving}
          >
            {saving ? "Kaydediliyor..." : "Değişiklikleri Kaydet"}
          </button>
        </div>
      </div>
    </main>
  );
}
