export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <style>{`
        .legal-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at 20% 10%, rgba(212,175,55,.18), transparent 28%),
            radial-gradient(circle at 80% 20%, rgba(255,220,120,.10), transparent 30%),
            radial-gradient(circle at 50% 90%, rgba(212,175,55,.10), transparent 35%),
            #050403;
          color: white;
          padding: 40px 20px;
          position: relative;
          overflow: hidden;
          font-family: Arial, sans-serif;
        }

        .particle {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #d4af37;
          opacity: .55;
          animation: float 9s infinite ease-in-out;
          box-shadow: 0 0 18px rgba(212,175,55,.8);
        }

        .particle:nth-child(1){ left:8%; top:18%; animation-delay:0s; }
        .particle:nth-child(2){ left:18%; top:74%; animation-delay:1s; }
        .particle:nth-child(3){ left:82%; top:16%; animation-delay:2s; }
        .particle:nth-child(4){ left:72%; top:78%; animation-delay:3s; }
        .particle:nth-child(5){ left:50%; top:10%; animation-delay:4s; }
        .particle:nth-child(6){ left:92%; top:48%; animation-delay:5s; }
        .particle:nth-child(7){ left:30%; top:42%; animation-delay:6s; }

        @keyframes float {
          0%,100% { transform: translateY(0) scale(.8); opacity:.25; }
          50% { transform: translateY(-45px) scale(1.15); opacity:1; }
        }

        .card {
          max-width: 980px;
          margin: 0 auto;
          background: rgba(8,7,5,.86);
          border: 1px solid rgba(212,175,55,.28);
          border-radius: 30px;
          padding: 44px;
          position: relative;
          z-index: 2;
          box-shadow: 0 0 80px rgba(212,175,55,.10);
          backdrop-filter: blur(20px);
        }

        .back {
          display: inline-block;
          margin-bottom: 28px;
          color: #d4af37;
          text-decoration: none;
          font-size: 14px;
        }

        h1 {
          color: #d4af37;
          font-size: 38px;
          margin-bottom: 8px;
        }

        .subtitle {
          color: rgba(255,255,255,.48);
          margin-bottom: 30px;
          font-size: 14px;
        }

        h2 {
          color: #f5d56b;
          margin-top: 34px;
          margin-bottom: 12px;
          font-size: 21px;
        }

        p, li {
          color: rgba(255,255,255,.78);
          line-height: 1.85;
          font-size: 15px;
        }

        ul {
          margin-left: 22px;
          margin-top: 10px;
        }

        .notice {
          margin: 28px 0;
          padding: 18px;
          border-radius: 18px;
          border: 1px solid rgba(212,175,55,.25);
          background: rgba(212,175,55,.07);
        }

        .footer {
          margin-top: 48px;
          padding-top: 28px;
          border-top: 1px solid rgba(212,175,55,.22);
          text-align: center;
        }

        .logo {
          color: #d4af37;
          font-size: 22px;
          font-weight: 800;
          letter-spacing: .42em;
          margin-bottom: 8px;
        }

        .tagline {
          color: rgba(255,255,255,.42);
          font-size: 12px;
          letter-spacing: .35em;
          margin-bottom: 18px;
        }

        .copyright {
          color: rgba(255,255,255,.45);
          font-size: 13px;
          line-height: 1.8;
        }

        @media (max-width: 700px) {
          .card { padding: 28px; }
          h1 { font-size: 30px; }
        }
      `}</style>

      <span className="particle"></span>
      <span className="particle"></span>
      <span className="particle"></span>
      <span className="particle"></span>
      <span className="particle"></span>
      <span className="particle"></span>
      <span className="particle"></span>

      <section className="card">
        <a href="/register" className="back">← Kayıt ekranına dön</a>

        <h1>Gizlilik Politikası</h1>
        <p className="subtitle">
          Son Güncelleme Tarihi: Haziran 2026 • MEYLOX Gizlilik Politikası v2.0
        </p>

        <div className="notice">
          Meylox, kullanıcı gizliliğini, veri güvenliğini ve dijital hakları korumayı temel ilkelerinden biri olarak kabul eder.
        </div>

        <h2>1. Giriş ve Kapsam</h2>
        <p>
          Bu Gizlilik Politikası, Meylox platformunu ziyaret eden, hesap oluşturan veya platform hizmetlerinden yararlanan tüm kullanıcılar için geçerlidir.
        </p>
        <p>
          Meylox; global arkadaşlık, dil öğrenme, kültür paylaşımı ve güvenli sosyal iletişim amacıyla geliştirilen bir platformdur. Platformu kullanarak bu politikada açıklanan veri işleme süreçlerini kabul etmiş olursunuz.
        </p>

        <h2>2. 18 Yaş Sınırı</h2>
        <p>
          Meylox yalnızca 18 yaş ve üzeri bireylere yöneliktir. 18 yaşından küçük kişilerin platformda hesap oluşturması veya hizmetlerden yararlanması yasaktır.
        </p>
        <p>
          18 yaş altı olduğu tespit edilen veya bu yönde ciddi şüphe bulunan hesaplar incelenebilir, kısıtlanabilir veya kalıcı olarak kapatılabilir.
        </p>

        <h2>3. Toplanan Bilgiler</h2>
        <p>
          Meylox, platformun çalışması ve güvenli hizmet sunulması için bazı kullanıcı bilgilerini toplayabilir.
        </p>
        <ul>
          <li>Kullanıcı adı,</li>
          <li>E-posta adresi,</li>
          <li>Doğum tarihi,</li>
          <li>Ülke bilgisi,</li>
          <li>Cinsiyet bilgisi,</li>
          <li>Konuşulan dil ve öğrenilmek istenen dil bilgileri,</li>
          <li>Profil bilgileri,</li>
          <li>Teknik kullanım verileri.</li>
        </ul>

        <h2>4. Verilerin Kullanım Amaçları</h2>
        <p>Toplanan bilgiler aşağıdaki amaçlarla kullanılabilir:</p>
        <ul>
          <li>Kullanıcı hesabı oluşturmak ve yönetmek,</li>
          <li>Profil özelliklerini çalıştırmak,</li>
          <li>Dil öğrenme ve kültür paylaşımı özelliklerini sunmak,</li>
          <li>Platform güvenliğini sağlamak,</li>
          <li>Sahte hesap, spam, taciz ve dolandırıcılığı önlemek,</li>
          <li>Şikayet ve moderasyon süreçlerini yürütmek,</li>
          <li>Teknik sorunları tespit etmek ve gidermek,</li>
          <li>Kullanıcı deneyimini geliştirmek.</li>
        </ul>

        <h2>5. Profil Verileri</h2>
        <p>
          Kullanıcı tarafından profil alanına eklenen bilgiler, platformun yapısı gereği diğer kullanıcılar tarafından görülebilir. Bu nedenle kullanıcılar profil alanına ekledikleri bilgiler konusunda dikkatli olmalıdır.
        </p>

        <h2>6. Mesajlaşma ve İletişim Verileri</h2>
        <p>
          Meylox üzerinde gerçekleşen mesajlaşmalar, iletişim özelliklerinin çalışması için teknik olarak işlenebilir ve saklanabilir.
        </p>
        <p>
          Kullanıcı güvenliği, şikayet incelemesi, kötüye kullanım tespiti veya yasal yükümlülükler kapsamında gerekli görülen durumlarda mesajlaşma içerikleri incelenebilir.
        </p>

        <h2>7. Fotoğraf ve Medya Verileri</h2>
        <p>
          Kullanıcılar profil fotoğrafı veya platformun izin verdiği medya içeriklerini yükleyebilir. Bu içerikler profil görünürlüğü ve kullanıcı deneyimi amacıyla saklanabilir.
        </p>
        <p>
          Şiddet, çıplaklık, cinsel içerik, sahte kimlik, nefret sembolü veya topluluk kurallarına aykırı medya içerikleri kaldırılabilir.
        </p>

        <h2>8. Teknik Veriler</h2>
        <p>
          Meylox; cihaz, tarayıcı, oturum, IP adresi, erişim zamanı, hata kayıtları ve benzeri teknik verileri güvenlik ve teknik işleyiş amacıyla işleyebilir.
        </p>

        <h2>9. Çerezler ve Benzeri Teknolojiler</h2>
        <p>
          Meylox; oturum yönetimi, güvenlik, kullanıcı deneyimi, teknik performans ve reklam hizmetleri amacıyla çerezler veya benzeri teknolojiler kullanabilir.
        </p>
        <p>
          Çerezler, kullanıcının oturumunun açık kalmasını, tercihlerin hatırlanmasını ve platformun güvenli şekilde çalışmasını sağlayabilir.
        </p>

        <h2>10. Teknik Altyapı ve Hizmet Sağlayıcılar</h2>
        <p>
          Meylox; kimlik doğrulama, veritabanı, dosya saklama, barındırma, güvenlik, analiz ve benzeri teknik işlemler için üçüncü taraf altyapı hizmetlerinden yararlanabilir.
        </p>
        <p>
          Bu kapsamda kullanıcı verileri, platformun çalışmasını sağlayan güvenilir teknik hizmet sağlayıcılar üzerinde işlenebilir ve saklanabilir.
        </p>

        <h2>11. Verilerin Paylaşılması</h2>
        <p>
          Meylox, kullanıcı verilerini satmaz. Kullanıcı verileri yalnızca platformun çalışması, güvenliğin sağlanması, yasal yükümlülüklerin yerine getirilmesi, teknik altyapı hizmetlerinin kullanılması veya reklam destekli hizmetlerin sunulması için gerekli olduğu ölçüde işlenebilir.
        </p>
        <p>
          Yasal zorunluluk halinde yetkili resmi makamlarla bilgi paylaşımı yapılabilir.
        </p>

        <h2>12. Veri Güvenliği</h2>
        <p>
          Meylox, kullanıcı verilerinin güvenliğini sağlamak için makul teknik ve idari önlemler almayı hedefler.
        </p>
        <p>
          Bununla birlikte internet üzerinden yapılan hiçbir veri aktarımının tamamen risksiz olduğu garanti edilemez. Kullanıcılar güçlü şifre kullanmalı ve giriş bilgilerini üçüncü kişilerle paylaşmamalıdır.
        </p>

        <h2>13. Şikayet, Raporlama ve Moderasyon Verileri</h2>
        <p>
          Kullanıcıların yaptığı şikayetler, engellemeler ve raporlamalar platform güvenliği için işlenebilir. Meylox, topluluk kurallarını ihlal eden hesapları incelemek için bu verilerden yararlanabilir.
        </p>

        <h2>14. Verilerin Saklanması</h2>
        <p>
          Meylox, kullanıcı verilerini platform hizmetlerinin sağlanması, güvenlik, yasal yükümlülükler ve teknik gereklilikler doğrultusunda gerekli olduğu süre boyunca saklayabilir.
        </p>
        <p>
          Hesap kapatma, kısıtlama veya kalıcı ban durumlarında bazı kayıtlar güvenlik, kötüye kullanımın önlenmesi veya yasal gereklilikler nedeniyle belirli sürelerle saklanabilir.
        </p>

        <h2>15. Kullanıcı Hakları</h2>
        <p>
          Kullanıcılar, uygulanabilir veri koruma mevzuatı kapsamında kişisel verileriyle ilgili bilgi talep etme, düzeltme isteme, silinmesini talep etme veya işlenmesine itiraz etme haklarına sahip olabilir.
        </p>

        <h2>16. Uluslararası Veri İşleme</h2>
        <p>
          Meylox global bir platformdur. Kullanıcı verileri, platformun teknik altyapısının bulunduğu veya hizmet sağlayıcılarının faaliyet gösterdiği ülkelerde işlenebilir.
        </p>

        <h2>17. Reklam Hizmetleri</h2>
        <p>
          Meylox, platformun sürdürülebilirliğini desteklemek amacıyla reklam destekli hizmetler sunabilir.
        </p>
        <p>
          Gösterilen reklamlar; platformun geliştirilmesi, ücretsiz hizmetlerin devamlılığının sağlanması, teknik altyapının güçlendirilmesi ve kullanıcı deneyiminin iyileştirilmesi amacıyla kullanılabilir.
        </p>
        <p>
          Meylox, kullanıcı deneyimini olumsuz etkileyecek aşırı reklam modellerinden kaçınmayı hedefler. Reklam gösterim yöntemleri, reklam sağlayıcıları ve reklam teknolojileri zaman içinde değiştirilebilir veya güncellenebilir.
        </p>
        <p>
          Premium üyelik veya benzeri ücretli hizmetlerde reklam gösterimi azaltılabilir veya tamamen kaldırılabilir.
        </p>

        <h2>18. Premium Hizmetler</h2>
        <p>
          Meylox ileride premium üyelik, gelişmiş filtreler, profil öne çıkarma, reklamsız kullanım veya benzeri ek hizmetler sunabilir. Bu hizmetlerin koşulları ayrıca duyurulabilir.
        </p>

        <h2>19. Yapay Zeka ve Çeviri Hizmetleri</h2>
        <p>
          Meylox ileride yapay zeka destekli çeviri, güvenlik, öneri, moderasyon veya benzeri özellikler sunabilir. Bu hizmetler kapsamında bazı içerikler teknik olarak işlenebilir.
        </p>
        <p>
          Yapay zeka destekli hizmetler kullanıma sunulduğunda, ilgili kullanım koşulları ve veri işleme açıklamaları ayrıca güncellenebilir.
        </p>

        <h2>20. Hesap Silme Talepleri</h2>
        <p>
          Kullanıcılar, ileride sunulabilecek hesap yönetimi araçları veya resmi iletişim kanalları aracılığıyla hesaplarının kapatılmasını veya silinmesini talep edebilir.
        </p>
        <p>
          Hesap kapatma talepleri sonrasında bazı bilgiler; güvenlik, dolandırıcılığın önlenmesi, yasal yükümlülüklerin yerine getirilmesi ve platform güvenliğinin korunması amacıyla belirli sürelerle saklanabilir.
        </p>

        <h2>21. Veri Koruma ve Mevzuat Uyumu</h2>
        <p>
          Meylox, uygulanabilir veri koruma mevzuatlarına uyum sağlamayı hedefler. Kullanıcı verilerinin korunması amacıyla makul teknik, idari ve güvenlik önlemleri uygulanabilir.
        </p>

        <h2>22. Gelecekteki Hizmetler</h2>
        <p>
          Meylox; yeni özellikler, premium hizmetler, reklam sistemleri, yapay zeka destekli araçlar, çeviri hizmetleri, mobil uygulamalar ve benzeri ek hizmetleri ileride kullanıma sunabilir.
        </p>
        <p>
          Bu hizmetlerin kullanımıyla ilgili ek şartlar, politikalar veya kullanım kuralları ayrıca duyurulabilir.
        </p>

        <h2>23. Politika Güncellemeleri</h2>
        <p>
          Meylox, bu Gizlilik Politikası’nı zaman zaman güncelleyebilir. Güncellenmiş politika platformda yayınlandığı tarihten itibaren geçerli olur.
        </p>

        <h2>24. İletişim</h2>
        <p>
          Meylox ile ilgili resmi iletişim kanalları ileride platform üzerinde ayrıca duyurulacaktır. V2 sürümünde resmi iletişim adresi olarak info@meylox.com kullanılabilir ve bu sayfaya iletişim bölümü eklenebilir.
        </p>

        <h2>25. Son Hükümler</h2>
        <p>
          Bu Gizlilik Politikası platformun kullanılmasıyla birlikte yürürlüğe girer. Güncel sürüm, platform üzerinde yayınlanan en son sürümdür.
        </p>

        <div className="footer">
          <div className="logo">MEYLOX</div>
          <div className="tagline">MEET • LEARN • CONNECT</div>
          <div className="copyright">
            © 2026 MEYLOX<br />
            All Rights Reserved<br /><br />
            MEYLOX is a global friendship, language learning and cultural exchange platform designed for safe communication.
          </div>
        </div>
      </section>
    </main>
  );
}