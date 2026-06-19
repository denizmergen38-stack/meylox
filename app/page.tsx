"use client";

import Link from "next/link";

const flags = [
  { flag: "🇹🇷", text: "Merhaba!", img: "https://i.pravatar.cc/80?img=12", pos: "top-[18%] left-[8%]" },
  { flag: "🇺🇸", text: "Hello!", img: "https://i.pravatar.cc/80?img=32", pos: "top-[22%] right-[2%]" },
  { flag: "🇩🇪", text: "Hallo!", img: "https://i.pravatar.cc/80?img=47", pos: "top-[48%] right-[-2%]" },
  { flag: "🇫🇷", text: "Salut!", img: "https://i.pravatar.cc/80?img=25", pos: "bottom-[28%] left-[5%]" },
  { flag: "🇯🇵", text: "こんにちは!", img: "https://i.pravatar.cc/80?img=64", pos: "bottom-[16%] right-[4%]" },
  { flag: "🇧🇷", text: "Olá!", img: "https://i.pravatar.cc/80?img=56", pos: "bottom-[40%] left-[40%]" },
];

const languageFlags = [
  ["https://flagcdn.com/w40/tr.png", "TR"],
  ["https://flagcdn.com/w40/gb.png", "EN"],
  ["https://flagcdn.com/w40/es.png", "ES"],
  ["https://flagcdn.com/w40/fr.png", "FR"],
  ["https://flagcdn.com/w40/sa.png", "AR"],
  ["https://flagcdn.com/w40/de.png", "DE"],
];

const navLinks = [
  ["Ana Sayfa", "/"],
  ["Keşfet", "/discover"],
  ["Öğren", "/learn"],
  ["Bağlan", "/connect"],
  ["Topluluk", "/community"],
  ["Hakkımızda", "/about"],
];

const featureCards = [
  ["👥", "İnsanlarla Tanış", "Farklı kültürlerden insanlarla tanış ve kalıcı arkadaşlıklar kur.", "/connect"],
  ["📚", "Öğren & Geliş", "Yeni bilgiler öğren, deneyim paylaş ve kendini geliştir.", "/learn"],
  ["🌍", "Dünyayı Keşfet", "Farklı kültürleri keşfet, ufkunu genişlet.", "/discover"],
  ["🔗", "Bağlan & Paylaş", "Ortak ilgi alanlarında insanlarla bağlan, projeler üret.", "/community"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#070604] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Poppins:wght@300;400;500;600;700&display=swap');
        @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-14px);} }
        @keyframes pulse { 0%,100%{opacity:.55;transform:scale(1);} 50%{opacity:1;transform:scale(1.08);} }
        @keyframes slowSpin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
        @keyframes shine { 0%{left:-80%;} 100%{left:140%;} }

        .font-cinzel { font-family:'Cinzel',serif; }
        .font-poppins { font-family:'Poppins',sans-serif; }
        .gold-text { background:linear-gradient(135deg,#b98222,#fff0a8,#d4af37); -webkit-background-clip:text; color:transparent; }
        .btn { position:relative; overflow:hidden; transition:.25s ease; }
        .btn:hover { transform:translateY(-3px) scale(1.03); box-shadow:0 0 30px rgba(212,175,55,.22); }
        .btn:before { content:""; position:absolute; top:0; left:-80%; width:45%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent); transform:skewX(-20deg); }
        .btn:hover:before { animation:shine .8s ease; }
        .flag-card { animation:float 4s ease-in-out infinite; }
        .glow-dot { animation:pulse 2.4s ease-in-out infinite; }
        .orbit { animation:slowSpin 46s linear infinite; }
        .tree-wrap:hover .tree-img { transform:scale(1.03) rotate(0.5deg); filter:brightness(1.08) drop-shadow(0 0 85px rgba(212,175,55,.38)); }
        .tree-img { transition:.8s ease; mix-blend-mode:screen; }
        .feature-card { transition:.3s ease; }
        .feature-card:hover { transform:translateY(-8px); border-color:rgba(212,175,55,.5); background:rgba(255,255,255,.055); }
        .nav-link { position:relative; padding-bottom:4px; }
        .nav-link::after { content:''; position:absolute; bottom:0; left:0; width:0; height:1px; background:#d4af37; transition:width 0.3s ease; }
        .nav-link:hover::after { width:100%; }
        .nav-link:hover { color:white !important; }
      `}</style>

      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_72%_36%,rgba(212,175,55,.16),transparent_33%),radial-gradient(circle_at_22%_78%,rgba(37,99,235,.14),transparent_32%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(90deg,#070604_0%,rgba(7,6,4,.96)_36%,rgba(7,6,4,.7)_58%,#070604_100%)]" />

      <nav className="fixed left-0 right-0 top-0 z-50 flex h-[72px] items-center justify-between border-b border-[#d4af37]/12 bg-[#070604]/90 px-8 backdrop-blur-2xl lg:px-16">
        <Link href="/" className="flex items-center gap-3">
          <div className="font-cinzel gold-text text-xl font-bold tracking-[0.28em]">MEYLOX</div>
          <div className="hidden h-4 w-px bg-[#d4af37]/20 sm:block" />
          <div className="font-poppins hidden text-[10px] tracking-[0.3em] text-white/30 sm:block">MEET • LEARN • CONNECT</div>
        </Link>

        <div className="hidden items-center gap-8 font-poppins text-sm lg:flex">
          {navLinks.map(([item, href], i) => (
            <Link
              key={item}
              href={href}
              className={`nav-link transition-colors duration-200 ${i === 0 ? "text-[#d4af37]" : "text-white/55"}`}
              style={i === 0 ? { borderBottom: "1px solid #d4af37", paddingBottom: "4px" } : {}}
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden text-white/40 transition hover:text-white/70 sm:block">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>

          <button className="hidden text-white/40 transition hover:text-white/70 sm:block">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>

          <div className="mx-1 h-5 w-px bg-white/10" />

          <Link href="/login" className="btn rounded-lg border border-[#d4af37]/25 bg-[#d4af37]/5 px-5 py-2.5 font-poppins text-sm font-medium text-white/80 hover:border-[#d4af37]/50 hover:text-white">
            Giriş Yap
          </Link>

          <Link href="/register" className="btn rounded-lg bg-gradient-to-r from-[#d4af37] to-[#f8d875] px-5 py-2.5 font-poppins text-sm font-bold text-black">
            Kayıt Ol
          </Link>
        </div>
      </nav>

      <section className="relative grid min-h-screen w-full grid-cols-1 items-center lg:grid-cols-[45fr_55fr]" style={{ paddingTop:"72px" }}>
        <div className="z-20 px-8 py-10 lg:px-16">
          <h1 className="font-cinzel gold-text mb-2 text-5xl font-bold tracking-[0.16em] lg:text-6xl xl:text-7xl">
            MEYLOX
          </h1>

          <p className="font-poppins mb-10 text-[10px] tracking-[0.5em] text-white/35">
            MEET • LEARN • CONNECT
          </p>

          <h2 className="font-poppins mb-6 text-3xl font-bold leading-tight lg:text-4xl xl:text-5xl">
            Dünyayı keşfet,<br />
            insanlarla <span className="text-[#d4af37]">bağlan.</span>
          </h2>

          <p className="font-poppins mb-8 max-w-[480px] text-base leading-8 text-white/55">
            Farklı kültürlerden insanlarla tanış, öğren, paylaş ve birlikte büyü. Meylox, global bir sosyal öğrenme ve bağlantı platformudur.
          </p>

          <div className="mb-10 flex flex-wrap gap-4">
            <Link href="/discover" className="btn rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f8d875] px-7 py-4 font-poppins font-bold text-black">
              🧭 Keşfetmeye Başla
            </Link>

            <Link href="/about" className="btn rounded-xl border border-white/20 bg-black/20 px-7 py-4 font-poppins font-bold">
              ▶ Meylox&apos;u Tanı
            </Link>
          </div>

          <div className="mb-6 flex items-center gap-4">
            <div className="flex">
              {[12, 32, 47, 56].map((id) => (
                <img key={id} src={`https://i.pravatar.cc/80?img=${id}`} className="-mr-3 h-10 w-10 rounded-full border-2 border-[#070604]" alt="" />
              ))}
            </div>

            <p className="font-poppins text-sm text-white/45">
              Dünya genelinde binlerce kullanıcı Meylox&apos;ta buluşuyor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-poppins text-xs text-white/60">
            <span className="text-lg">🌐</span>
            {languageFlags.map(([flag, code]) => (
              <span key={code} className="flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/5 px-2.5 py-1.5">
                <img src={flag} alt={code} className="h-3.5 w-5 rounded-sm object-cover" />
                {code}
              </span>
            ))}
            <span className="text-[#d4af37]">+120</span>
          </div>
        </div>

        <div className="tree-wrap relative z-10 flex h-full min-h-[calc(100vh-72px)] w-full items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,.12),transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,60,180,.1),transparent_60%)]" />

          <div className="orbit absolute h-[600px] w-[600px] rounded-full border border-[#d4af37]/8" />
          <div className="orbit absolute h-[480px] w-[760px] rounded-full border border-blue-500/6" style={{ animationDuration:"62s", animationDirection:"reverse" }} />
          <div className="orbit absolute h-[380px] w-[860px] rounded-full border border-[#d4af37]/4" style={{ animationDuration:"80s" }} />

          <img src="/meylox-tree.png" alt="Meylox global tree" className="tree-img relative z-10 h-full w-full object-contain" style={{ maxHeight:"calc(100vh - 72px)", padding:"20px" }} />

          <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_40%,#070604_80%)]" />
          <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-[#070604] to-transparent" />

          {flags.map((item, i) => (
            <div key={item.text} className={`flag-card absolute ${item.pos} z-30 flex items-center gap-2 rounded-full border border-white/12 bg-black/75 px-3.5 py-2 font-poppins text-sm shadow-2xl backdrop-blur-xl`} style={{ animationDelay:`${i * 0.35}s` }}>
              <span className="text-xl">{item.flag}</span>
              <span className="font-medium">{item.text}</span>
              <img src={item.img} className="h-8 w-8 rounded-full border border-white/20" alt="" />
            </div>
          ))}

          {[
            { left:"20%", top:"25%", delay:0 },
            { left:"75%", top:"30%", delay:0.4 },
            { left:"15%", top:"60%", delay:0.8 },
            { left:"80%", top:"65%", delay:0.3 },
            { left:"50%", top:"15%", delay:0.6 },
          ].map((dot, i) => (
            <span key={i} className="glow-dot absolute z-20 h-2 w-2 rounded-full bg-[#d4af37]" style={{ left:dot.left, top:dot.top, animationDelay:`${dot.delay}s` }} />
          ))}
        </div>
      </section>

      <section className="relative z-20 w-full px-8 pb-16 pt-2 lg:px-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map(([icon, title, desc, href]) => (
            <Link key={title} href={href} className="feature-card group rounded-2xl border border-[#d4af37]/15 bg-white/[0.03] p-6">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 text-xl transition group-hover:scale-110">
                {icon}
              </div>
              <h3 className="font-poppins mb-2 text-base font-semibold">{title}</h3>
              <p className="font-poppins text-sm leading-6 text-white/40">{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}