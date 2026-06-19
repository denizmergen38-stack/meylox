"use client";
import { useState, useEffect, useRef } from "react";
import { supabase } from "../../supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; color: string; alpha: number; alphaSpeed: number;
    }[] = [];

    const colors = ["#d4af37","#f8d875","#b98222","#3b9eff","#1e4db7","#27b0ff","#a855f7","#ffffff"];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2.5 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random(),
        alphaSpeed: Math.random() * 0.01 + 0.003,
      });
    }

    let animId: number;
    let hue = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hue = (hue + 0.2) % 360;
      const grad = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, canvas.width*0.8);
      grad.addColorStop(0, `hsla(${hue},60%,8%,1)`);
      grad.addColorStop(0.5, `hsla(${(hue+60)%360},50%,5%,1)`);
      grad.addColorStop(1, "hsla(0,0%,3%,1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        p.alpha += p.alphaSpeed;
        if (p.alpha > 1 || p.alpha < 0) p.alphaSpeed *= -1;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * 0.8;
        ctx.fill();
        ctx.globalAlpha = 1;

        for (let j = i+1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist/100) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      });
      animId = requestAnimationFrame(animate);
    };

    animate();
    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", handleResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", handleResize); };
  }, []);

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError("E-posta veya şifre hatalı!");
    } else {
      window.location.href = "/dashboard";
    }
  };

  return (
    <main style={{ minHeight:'100vh', overflow:'hidden', position:'relative', display:'flex', alignItems:'center', justifyContent:'center', padding:'20px' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        .font-cinzel { font-family:'Cinzel',serif; }
        .font-poppins { font-family:'Poppins',sans-serif; }
        .gold-text { background:linear-gradient(135deg,#b98222,#fff0a8,#d4af37); -webkit-background-clip:text; color:transparent; }
        .input-field { width:100%; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:14px 16px; color:white; font-family:'Poppins',sans-serif; font-size:14px; outline:none; transition:border-color 0.2s; }
        .input-field:focus { border-color:rgba(212,175,55,0.6); background:rgba(255,255,255,0.08); }
        .input-field::placeholder { color:rgba(255,255,255,0.25); }
        .btn-gold { background:linear-gradient(135deg,#d4af37,#f8d875); color:#000; border:none; width:100%; padding:14px; border-radius:12px; font-family:'Poppins',sans-serif; font-weight:700; font-size:15px; cursor:pointer; transition:all 0.2s; }
        .btn-gold:hover { opacity:0.9; transform:translateY(-2px); box-shadow:0 8px 30px rgba(212,175,55,0.3); }
        .btn-gold:disabled { opacity:0.6; cursor:not-allowed; transform:none; }
        .divider { display:flex; align-items:center; gap:12px; margin:20px 0; }
        .divider span { flex:1; height:1px; background:rgba(255,255,255,0.08); }
        @keyframes fadeup { from{opacity:0;transform:translateY(24px);} to{opacity:1;transform:translateY(0);} }
        .fade { animation:fadeup 0.7s ease forwards; }
        .card { background:rgba(7,6,4,0.75); border:1px solid rgba(212,175,55,0.2); border-radius:24px; padding:40px; backdrop-filter:blur(24px); }
        .google-btn { width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:13px; display:flex; align-items:center; justify-content:center; gap:10px; cursor:pointer; transition:all 0.2s; color:white; font-family:'Poppins',sans-serif; font-size:14px; font-weight:500; }
        .google-btn:hover { background:rgba(255,255,255,0.09); border-color:rgba(255,255,255,0.25); }
        .error-box { background:rgba(255,50,50,0.1); border:1px solid rgba(255,50,50,0.3); border-radius:10px; padding:12px; font-family:'Poppins',sans-serif; font-size:13px; color:#ff6b6b; margin-bottom:16px; }
      `}</style>

      <canvas ref={canvasRef} style={{ position:'fixed', top:0, left:0, width:'100%', height:'100%', zIndex:0 }} />

      <div className="fade card" style={{ position:'relative', zIndex:10, width:'100%', maxWidth:'420px', color:'white' }}>
        
        <div style={{ textAlign:'center', marginBottom:'28px' }}>
          <a href="/" className="font-cinzel gold-text" style={{ fontSize:'22px', fontWeight:'700', letterSpacing:'0.25em', textDecoration:'none' }}>MEYLOX</a>
          <p className="font-poppins" style={{ fontSize:'10px', letterSpacing:'0.4em', color:'rgba(255,255,255,0.3)', marginTop:'4px' }}>MEET • LEARN • CONNECT</p>
        </div>

        <h1 className="font-poppins" style={{ fontSize:'22px', fontWeight:'700', marginBottom:'4px' }}>Tekrar hoş geldin 👋</h1>
        <p className="font-poppins" style={{ fontSize:'13px', color:'rgba(255,255,255,0.4)', marginBottom:'28px' }}>Hesabına giriş yap</p>

        {error && <div className="error-box">{error}</div>}

        <div style={{ marginBottom:'14px' }}>
          <label className="font-poppins" style={{ fontSize:'11px', color:'rgba(255,255,255,0.45)', marginBottom:'6px', display:'block' }}>E-posta</label>
          <input type="email" className="input-field" placeholder="ornek@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>

        <div style={{ marginBottom:'8px' }}>
          <label className="font-poppins" style={{ fontSize:'11px', color:'rgba(255,255,255,0.45)', marginBottom:'6px', display:'block' }}>Şifre</label>
          <div style={{ position:'relative' }}>
            <input type={showPass ? "text" : "password"} className="input-field" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={{ paddingRight:'48px' }}
              onKeyDown={e => e.key === 'Enter' && handleLogin()} />
            <button onClick={() => setShowPass(!showPass)} style={{ position:'absolute', right:'14px', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'rgba(255,255,255,0.4)', cursor:'pointer', fontSize:'16px' }}>
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        <div style={{ textAlign:'right', marginBottom:'24px' }}>
          <a href="/forgot-password" className="font-poppins" style={{ fontSize:'12px', color:'rgba(212,175,55,0.7)', textDecoration:'none' }}>Şifremi unuttum</a>
        </div>

        <button className="btn-gold" onClick={handleLogin} disabled={loading} style={{ marginBottom:'16px' }}>
          {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
        </button>

        <div className="divider">
          <span></span>
          <span className="font-poppins" style={{ fontSize:'11px', color:'rgba(255,255,255,0.25)' }}>veya</span>
          <span></span>
        </div>

        <button className="google-btn">
          <span style={{ fontSize:'18px' }}>🌐</span>
          Google ile devam et
        </button>

        <p className="font-poppins" style={{ textAlign:'center', fontSize:'13px', color:'rgba(255,255,255,0.4)', marginTop:'24px' }}>
          Hesabın yok mu?{' '}
          <a href="/register" style={{ color:'#d4af37', textDecoration:'none', fontWeight:'500' }}>Kayıt ol</a>
        </p>
      </div>
    </main>
  );
}