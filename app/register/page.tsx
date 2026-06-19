"use client";

import { useState } from "react";
import countryList from "country-list";
import ISO6391 from "iso-639-1";
import { supabase } from "../../supabase";

const countries = countryList.getNames().sort((a, b) => a.localeCompare(b, "tr"));
const languages = ISO6391.getAllNames().sort((a, b) => a.localeCompare(b, "tr"));

const maxDate = new Date(new Date().setFullYear(new Date().getFullYear() - 18))
  .toISOString()
  .split("T")[0];

function calculateAge(birthdate: string) {
  const today = new Date();
  const birth = new Date(birthdate);

  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
}

export default function Register() {
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    country: "",
    gender: "",
    birthdate: "",
    native_language: "",
    learning_language: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    if (
      !form.username ||
      !form.email ||
      !form.password ||
      !form.country ||
      !form.gender ||
      !form.birthdate ||
      !form.native_language ||
      !form.learning_language
    ) {
      setError("Lütfen tüm alanları doldurun!");
      return;
    }

    const age = calculateAge(form.birthdate);

    if (age < 18) {
      setError("Meylox yalnızca 18 yaş ve üzeri kullanıcılar içindir.");
      return;
    }

    if (!agreed) {
      setError("Kullanım şartlarını kabul etmelisiniz!");
      return;
    }

    setLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    });

    if (signUpError) {
      setLoading(false);
      setError(signUpError.message);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        id: data.user.id,
        username: form.username,
        country: form.country,
        gender: form.gender,
        birthdate: form.birthdate,
        native_language: form.native_language,
        learning_language: form.learning_language,
      });

      if (profileError) {
        setLoading(false);
        setError("Profil oluşturulamadı: " + profileError.message);
        return;
      }
    }

    setLoading(false);
    setSuccess("Kayıt başarılı! E-postanı kontrol et ve doğrulama linkine tıkla!");
  };

  return (
    <main style={{ minHeight:"100vh", background:"#070604", display:"flex", alignItems:"center", justifyContent:"center", padding:"20px", position:"relative", overflow:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        .font-cinzel { font-family:'Cinzel',serif; }
        .font-poppins { font-family:'Poppins',sans-serif; }
        .gold-text { background:linear-gradient(135deg,#b98222,#fff0a8,#d4af37); -webkit-background-clip:text; color:transparent; }
        .input-field { width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:13px 16px; color:white; font-family:'Poppins',sans-serif; font-size:14px; outline:none; transition:border-color 0.2s; color-scheme:dark; }
        .input-field:focus { border-color:rgba(212,175,55,0.6); background:rgba(255,255,255,0.07); }
        .input-field::placeholder { color:rgba(255,255,255,0.25); }
        select.input-field option { background:#1a1a1a; color:white; }
        .btn-gold { background:linear-gradient(135deg,#d4af37,#f8d875); color:#000; border:none; width:100%; padding:14px; border-radius:12px; font-family:'Poppins',sans-serif; font-weight:700; font-size:15px; cursor:pointer; transition:all 0.2s; }
        .btn-gold:hover { opacity:0.9; transform:translateY(-2px); box-shadow:0 8px 30px rgba(212,175,55,0.3); }
        .btn-gold:disabled { opacity:0.4; cursor:not-allowed; transform:none; }
        .label { font-family:'Poppins',sans-serif; font-size:11px; color:rgba(255,255,255,0.45); margin-bottom:6px; display:block; }
        .grid2 { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        @keyframes fadeup { from{opacity:0;transform:translateY(24px);} to{opacity:1;transform:translateY(0);} }
        .fade { animation:fadeup 0.7s ease forwards; }
        .checkbox-wrap { display:flex; align-items:flex-start; gap:10px; cursor:pointer; }
        .custom-checkbox { width:18px; height:18px; border:1px solid rgba(212,175,55,0.4); border-radius:4px; background:rgba(212,175,55,0.08); flex-shrink:0; margin-top:1px; display:flex; align-items:center; justify-content:center; transition:all 0.2s; }
        .custom-checkbox.checked { background:#d4af37; border-color:#d4af37; }
        .error-box { background:rgba(255,50,50,0.1); border:1px solid rgba(255,50,50,0.3); border-radius:10px; padding:12px; font-family:'Poppins',sans-serif; font-size:13px; color:#ff6b6b; margin-bottom:16px; }
        .success-box { background:rgba(50,255,100,0.1); border:1px solid rgba(50,255,100,0.3); border-radius:10px; padding:12px; font-family:'Poppins',sans-serif; font-size:13px; color:#6bff9e; margin-bottom:16px; }
        .mini-logo { width:24px; height:24px; object-fit:cover; border-radius:50%; margin-left:7px; vertical-align:middle; box-shadow:0 0 16px rgba(212,175,55,.35); }
      `}</style>

      <div style={{ position:"fixed", inset:0, background:"radial-gradient(circle at 70% 30%, rgba(212,175,55,0.1), transparent 50%), radial-gradient(circle at 30% 70%, rgba(30,77,183,0.1), transparent 50%)", zIndex:0 }} />

      <div className="fade" style={{ position:"relative", zIndex:10, width:"100%", maxWidth:"520px", color:"white", paddingTop:"20px", paddingBottom:"20px" }}>
        <div style={{ textAlign:"center", marginBottom:"24px" }}>
          <a href="/" className="font-cinzel gold-text" style={{ fontSize:"22px", fontWeight:"700", letterSpacing:"0.25em", textDecoration:"none" }}>MEYLOX</a>
          <p className="font-poppins" style={{ fontSize:"10px", letterSpacing:"0.4em", color:"rgba(255,255,255,0.3)", marginTop:"4px" }}>MEET • LEARN • CONNECT</p>
        </div>

        <div style={{ background:"rgba(7,6,4,0.8)", border:"1px solid rgba(212,175,55,0.2)", borderRadius:"24px", padding:"36px", backdropFilter:"blur(24px)" }}>
          <h1 className="font-poppins" style={{ fontSize:"22px", fontWeight:"700", marginBottom:"4px", display:"flex", alignItems:"center", gap:"6px" }}>
            Hesap oluştur
            <img src="/meylox-tree.png" alt="Meylox" className="mini-logo" />
          </h1>

          <p className="font-poppins" style={{ fontSize:"13px", color:"rgba(255,255,255,0.4)", marginBottom:"28px" }}>Global topluluğa katıl</p>

          {error && <div className="error-box">{error}</div>}
          {success && <div className="success-box">{success}</div>}

          <div className="grid2" style={{ marginBottom:"14px" }}>
            <div>
              <label className="label">Kullanıcı Adı</label>
              <input name="username" type="text" className="input-field" placeholder="kullanici_adi" value={form.username} onChange={handleChange} />
            </div>
            <div>
              <label className="label">E-posta</label>
              <input name="email" type="email" className="input-field" placeholder="ornek@email.com" value={form.email} onChange={handleChange} />
            </div>
          </div>

          <div style={{ marginBottom:"14px" }}>
            <label className="label">Şifre</label>
            <div style={{ position:"relative" }}>
              <input name="password" type={showPass ? "text" : "password"} className="input-field" placeholder="••••••••" value={form.password} onChange={handleChange} style={{ paddingRight:"48px" }} />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position:"absolute", right:"14px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:"rgba(255,255,255,0.4)", cursor:"pointer", fontSize:"16px" }}>
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div className="grid2" style={{ marginBottom:"14px" }}>
            <div>
              <label className="label">Ülke</label>
              <select name="country" className="input-field" value={form.country} onChange={handleChange}>
                <option value="">Seç...</option>
                {countries.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Cinsiyet</label>
              <select name="gender" className="input-field" value={form.gender} onChange={handleChange}>
                <option value="">Seç...</option>
                <option>Erkek</option>
                <option>Kadın</option>
                <option>Belirtmek istemiyorum</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom:"14px" }}>
            <label className="label">Doğum Tarihi</label>
            <input name="birthdate" type="date" className="input-field" max={maxDate} value={form.birthdate} onChange={handleChange} />
          </div>

          <div style={{ marginBottom:"14px" }}>
            <label className="label">Konuştuğun Dil</label>
            <select name="native_language" className="input-field" value={form.native_language} onChange={handleChange}>
              <option value="">Seç...</option>
              {languages.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <div style={{ marginBottom:"24px" }}>
            <label className="label">Öğrenmek İstediğin Dil</label>
            <select name="learning_language" className="input-field" value={form.learning_language} onChange={handleChange}>
              <option value="">Seç...</option>
              {languages.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <div style={{ marginBottom:"24px" }}>
            <div className="checkbox-wrap" onClick={() => setAgreed(!agreed)}>
              <div className={`custom-checkbox ${agreed ? "checked" : ""}`}>
                {agreed && <span style={{ color:"#000", fontSize:"12px", fontWeight:"700" }}>✓</span>}
              </div>

              <span className="font-poppins" style={{ fontSize:"12px", color:"rgba(255,255,255,0.5)", lineHeight:1.5 }}>
                <a href="/terms" onClick={(e) => e.stopPropagation()} style={{ color:"#d4af37", textDecoration:"none" }}>
                  Kullanım Şartları
                </a>{" "}
                ve{" "}
                <a href="/privacy" onClick={(e) => e.stopPropagation()} style={{ color:"#d4af37", textDecoration:"none" }}>
                  Gizlilik Politikası
                </a>{" "}
                okudum, kabul ediyorum.
              </span>
            </div>
          </div>

          <button className="btn-gold" onClick={handleRegister} disabled={loading || !agreed}>
            {loading ? "Kayıt yapılıyor..." : "Kayıt Ol"}
          </button>

          <p className="font-poppins" style={{ textAlign:"center", fontSize:"13px", color:"rgba(255,255,255,0.4)", marginTop:"20px" }}>
            Zaten hesabın var mı?{" "}
            <a href="/login" style={{ color:"#d4af37", textDecoration:"none", fontWeight:"500" }}>Giriş yap</a>
          </p>
        </div>
      </div>
    </main>
  );
}