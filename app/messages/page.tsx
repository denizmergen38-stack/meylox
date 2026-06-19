import Link from "next/link";

export default function MessagesPage() {
  return (
    <main className="page">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }

        .page {
          min-height: 100vh;
          padding: 24px;
          color: #fff;
          font-family: Arial, sans-serif;
          background:
            radial-gradient(circle at 15% 5%, rgba(216,180,106,.22), transparent 32%),
            radial-gradient(circle at 85% 15%, rgba(216,180,106,.13), transparent 28%),
            radial-gradient(circle at 50% 100%, rgba(120,85,25,.12), transparent 35%),
            linear-gradient(180deg, #080808, #000);
        }

        .top {
          min-height: 150px;
          border: 1px solid rgba(216,180,106,.28);
          border-radius: 34px;
          padding: 28px;
          margin-bottom: 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: linear-gradient(135deg, rgba(12,12,12,.92), rgba(25,18,7,.72));
          box-shadow: 0 30px 80px rgba(0,0,0,.55);
        }

        .back {
          color: #d8b46a;
          text-decoration: none;
          font-size: 14px;
        }

        h1 { margin: 10px 0 8px; font-size: 40px; }
        h2, h3, p { margin: 0; }
        .muted { color: #aaa; font-size: 14px; line-height: 1.5; }
        .gold { color: #d8b46a; }

        .badge {
          border: 1px solid #d8b46a;
          color: #f3d58d;
          border-radius: 999px;
          padding: 10px 16px;
          font-size: 13px;
          font-weight: 800;
          background: rgba(216,180,106,.08);
        }

        .layout {
          display: grid;
          grid-template-columns: 360px 1fr 360px;
          gap: 20px;
        }

        .panel {
          border: 1px solid rgba(216,180,106,.2);
          border-radius: 32px;
          background: rgba(8,8,8,.78);
          backdrop-filter: blur(16px);
          box-shadow: 0 26px 80px rgba(0,0,0,.55);
        }

        .leftPanel, .rightPanel { padding: 20px; }

        .miniProfile {
          display: flex;
          gap: 14px;
          align-items: center;
          padding: 16px;
          border-radius: 24px;
          border: 1px solid rgba(216,180,106,.22);
          background: linear-gradient(135deg, rgba(216,180,106,.13), rgba(255,255,255,.03));
          margin-bottom: 18px;
        }

        .avatar {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f7dc92, #8d671f);
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          flex-shrink: 0;
          box-shadow: 0 0 28px rgba(216,180,106,.28);
        }

        .onlineDot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #32d583;
          display: inline-block;
          margin-right: 6px;
        }

        .search {
          width: 100%;
          margin: 16px 0;
          padding: 15px;
          border-radius: 18px;
          border: 1px solid rgba(216,180,106,.25);
          background: #101010;
          color: #fff;
          outline: none;
        }

        .chat {
          display: grid;
          grid-template-columns: 54px 1fr auto;
          gap: 13px;
          padding: 14px;
          border-radius: 24px;
          border: 1px solid #242424;
          background: rgba(18,18,18,.86);
          margin-bottom: 12px;
        }

        .chat.active {
          border-color: #d8b46a;
          background: linear-gradient(135deg, rgba(216,180,106,.18), rgba(12,12,12,.95));
        }

        .chatTop {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          align-items: center;
        }

        .time { color: #777; font-size: 12px; }
        .unread {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #d8b46a;
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 900;
        }

        .mainChat {
          min-height: 760px;
          display: flex;
          flex-direction: column;
          padding: 20px;
          background:
            linear-gradient(135deg, rgba(216,180,106,.06), transparent 35%),
            rgba(8,8,8,.82);
        }

        .chatHeader {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 18px;
          border-bottom: 1px solid rgba(216,180,106,.16);
        }

        .securityBar {
          margin: 18px 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .securityItem {
          border: 1px solid rgba(216,180,106,.18);
          background: rgba(216,180,106,.06);
          border-radius: 18px;
          padding: 12px;
          color: #d8b46a;
          font-size: 12px;
          text-align: center;
          font-weight: 700;
        }

        .messages {
          flex: 1;
          padding: 10px 0 20px;
        }

        .bubble {
          max-width: 72%;
          padding: 16px 18px;
          border-radius: 24px;
          margin-bottom: 16px;
          font-size: 14px;
          line-height: 1.5;
        }

        .left {
          background: #111;
          border: 1px solid #303030;
        }

        .right {
          margin-left: auto;
          background: linear-gradient(135deg, #f3d58d, #c99a39);
          color: #000;
          font-weight: 800;
        }

        .bubbleTime {
          display: block;
          margin-top: 8px;
          font-size: 11px;
          opacity: .55;
        }

        .writeBox {
          border-top: 1px solid rgba(216,180,106,.16);
          padding-top: 18px;
        }

        .tools {
          display: flex;
          gap: 10px;
          margin-bottom: 12px;
        }

        .tool {
          width: 38px;
          height: 38px;
          border-radius: 14px;
          border: 1px solid rgba(216,180,106,.22);
          background: #111;
          color: #d8b46a;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .inputRow {
          display: flex;
          gap: 12px;
        }

        .inputRow input {
          flex: 1;
          padding: 16px;
          border-radius: 20px;
          border: 1px solid rgba(216,180,106,.25);
          background: #101010;
          color: white;
          outline: none;
        }

        .send {
          border: 0;
          border-radius: 20px;
          padding: 0 28px;
          background: linear-gradient(135deg, #f3d58d, #c99a39);
          color: #000;
          font-weight: 900;
          cursor: pointer;
        }

        .profileBig {
          width: 110px;
          height: 110px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f7dc92, #8d671f);
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
          font-size: 46px;
          font-weight: 900;
          box-shadow: 0 0 45px rgba(216,180,106,.32);
        }

        .center { text-align: center; }

        .box {
          margin-top: 12px;
          padding: 15px;
          border-radius: 22px;
          border: 1px solid #252525;
          background: rgba(17,17,17,.92);
        }

        .verify {
          border-color: rgba(50,213,131,.35);
          background: rgba(50,213,131,.06);
        }

        .progress {
          height: 9px;
          border-radius: 999px;
          background: #191919;
          overflow: hidden;
          margin-top: 10px;
        }

        .progress span {
          display: block;
          height: 100%;
          width: 84%;
          background: linear-gradient(90deg, #d8b46a, #f3d58d);
        }

        .tag {
          display: inline-block;
          margin: 7px 6px 0 0;
          padding: 7px 11px;
          border-radius: 999px;
          border: 1px solid rgba(216,180,106,.28);
          color: #d8b46a;
          background: rgba(216,180,106,.07);
          font-size: 12px;
        }

        .actionGrid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 14px;
        }

        .outlineBtn {
          padding: 13px;
          border-radius: 18px;
          border: 1px solid rgba(216,180,106,.28);
          background: #111;
          color: #d8b46a;
          font-weight: 700;
        }

        @media(max-width: 1150px) {
          .layout { grid-template-columns: 1fr; }
          .top { flex-direction: column; align-items: flex-start; gap: 14px; }
          .securityBar { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="top">
        <div>
          <Link href="/dashboard" className="back">← Dashboard</Link>
          <h1>Mesajlar</h1>
          <p className="muted">
            Güvenli global sohbetler, dil pratiği, kültür paylaşımı ve saygılı bağlantılar.
          </p>
        </div>
        <div className="badge">MEET • LEARN • CONNECT</div>
      </section>

      <section className="layout">
        <aside className="panel leftPanel">
          <div className="miniProfile">
            <div className="avatar">D</div>
            <div>
              <h3>Deniz Mergen</h3>
              <p className="muted">
                <span className="onlineDot"></span>
                Çevrimiçi • Premium Preview
              </p>
            </div>
          </div>

          <h2>Sohbetler</h2>
          <p className="muted">Global arkadaşlık ve dil pratiği</p>

          <input className="search" placeholder="Sohbetlerde ara..." />

          <div className="chat active">
            <div className="avatar">A</div>
            <div>
              <div className="chatTop">
                <b>Ana</b>
                <span className="time">Şimdi</span>
              </div>
              <p className="gold">İspanya • İspanyolca</p>
              <p className="muted">Bugün İspanyolca pratik yapabiliriz.</p>
            </div>
            <div className="unread">2</div>
          </div>

          <div className="chat">
            <div className="avatar">Y</div>
            <div>
              <div className="chatTop">
                <b>Yuki</b>
                <span className="time">12 dk</span>
              </div>
              <p className="gold">Japonya • Japonca</p>
              <p className="muted">Merhaba Deniz, bugün nasılsın?</p>
            </div>
          </div>

          <div className="chat">
            <div className="avatar">L</div>
            <div>
              <div className="chatTop">
                <b>Lina</b>
                <span className="time">1 sa</span>
              </div>
              <p className="gold">Almanya • Almanca</p>
              <p className="muted">Kültür paylaşımı güzel fikir.</p>
            </div>
            <div className="unread">1</div>
          </div>

          <div className="chat">
            <div className="avatar">M</div>
            <div>
              <div className="chatTop">
                <b>Maria</b>
                <span className="time">Dün</span>
              </div>
              <p className="gold">Brezilya • Portekizce</p>
              <p className="muted">Sonra görüşürüz arkadaşım.</p>
            </div>
          </div>
        </aside>

        <section className="panel mainChat">
          <div className="chatHeader">
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div className="avatar">A</div>
              <div>
                <h2>Ana</h2>
                <p className="muted">Madrid, İspanya • Çevrimiçi • Dil partneri</p>
              </div>
            </div>
            <div className="badge">Güvenli Sohbet Aktif</div>
          </div>

          <div className="securityBar">
            <div className="securityItem">18+ kontrol aktif</div>
            <div className="securityItem">Şikayet sistemi hazır</div>
            <div className="securityItem">Saygılı iletişim modu</div>
          </div>

          <div className="messages">
            <div className="bubble left">
              Merhaba Deniz! Meylox mesajlar bölümüne hoş geldin.
              <span className="bubbleTime">22:10</span>
            </div>

            <div className="bubble right">
              Teşekkürler Ana. İngilizce pratik yapmak ve saygılı insanlarla tanışmak istiyorum.
              <span className="bubbleTime">22:11</span>
            </div>

            <div className="bubble left">
              Harika. Dil, kültür ve günlük yaşam hakkında konuşabiliriz.
              <span className="bubbleTime">22:12</span>
            </div>

            <div className="bubble right">
              Güzel. Meylox dating app değil, gerçek global bağlantı için.
              <span className="bubbleTime">22:13</span>
            </div>
          </div>

          <div className="writeBox">
            <div className="tools">
              <div className="tool">＋</div>
              <div className="tool">📷</div>
              <div className="tool">😊</div>
              <div className="tool">🌍</div>
            </div>

            <div className="inputRow">
              <input placeholder="Saygılı bir mesaj yaz..." />
              <button className="send">Gönder</button>
            </div>

            <p className="muted" style={{ marginTop: 10 }}>
              Video arama yok. Sesli arama yok. Fotoğraf paylaşımı ileride moderasyonla açılacak.
            </p>
          </div>
        </section>

        <aside className="panel rightPanel">
          <div className="center">
            <div className="profileBig">A</div>
            <h2>Ana</h2>
            <p className="gold">@ana.world</p>
            <p className="muted">Madrid, İspanya</p>
          </div>

          <div className="box verify">
            <b>Doğrulama Durumu</b>
            <p className="muted">18+ aktif • Profil güvenli görünüyor</p>
          </div>

          <div className="box">
            <b>Profil Gücü</b>
            <p className="muted">84% tamamlandı</p>
            <div className="progress"><span></span></div>
          </div>

          <div className="box">
            <b>Ülke</b>
            <p className="muted">İspanya</p>
          </div>

          <div className="box">
            <b>Konuştuğu Dil</b>
            <p className="muted">İspanyolca</p>
          </div>

          <div className="box">
            <b>Öğrenmek İstediği Dil</b>
            <p className="muted">İngilizce</p>
          </div>

          <div className="box">
            <b>İlgi Alanları</b><br />
            <span className="tag">Dil Öğrenme</span>
            <span className="tag">Kültür</span>
            <span className="tag">Müzik</span>
            <span className="tag">Seyahat</span>
          </div>

          <div className="box">
            <b className="gold">Güvenli Sohbet Notu</b>
            <p className="muted">
              Meylox arkadaşlık, dil öğrenme ve kültür paylaşımı içindir.
              Taciz, spam, fake hesap ve +18 içerik yasaktır.
            </p>
          </div>

          <div className="actionGrid">
            <button className="outlineBtn">Raporla</button>
            <button className="outlineBtn">Engelle</button>
          </div>
        </aside>
      </section>
    </main>
  );
}