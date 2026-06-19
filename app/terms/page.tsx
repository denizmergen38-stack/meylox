export default function TermsPage() {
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
          letter-spacing: .02em;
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
          color: rgba(255,255,255,.82);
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

        <h1>Kullanım Şartları</h1>
        <p className="subtitle">
          Son Güncelleme Tarihi: Haziran 2026 • MEYLOX Kullanım Şartları v1.1
        </p>

        <div className="notice">
          Meylox’u kullanarak bu Kullanım Şartları’nı, Gizlilik Politikası’nı ve platformun topluluk kurallarını okuduğunuzu, anladığınızı ve kabul ettiğinizi beyan etmiş olursunuz.
        </div>

        <h2>1. Giriş ve Kapsam</h2>
        <p>
          Meylox; global arkadaşlık, dil öğrenme, kültür paylaşımı ve güvenli sosyal iletişim amacıyla oluşturulmuş dijital bir platformdur. Bu Kullanım Şartları, Meylox’a kayıt olan, platformu ziyaret eden veya platform üzerinde herhangi bir işlem gerçekleştiren tüm kullanıcılar için geçerlidir.
        </p>

        <h2>2. Platformun Amacı</h2>
        <p>
          Meylox’un temel amacı, farklı ülkelerden kullanıcıların güvenli bir ortamda arkadaşlık kurmasını, dil pratiği yapmasını ve kültürel etkileşimde bulunmasını sağlamaktır. Meylox bir dating, flört, eş bulma veya yetişkin içerik platformu değildir.
        </p>

        <h2>3. Yaş Sınırı</h2>
        <p>
          Meylox yalnızca 18 yaş ve üzeri bireylere yöneliktir. 18 yaşından küçük kişilerin platform üzerinde hesap oluşturması, hizmetleri kullanması veya herhangi bir şekilde kullanıcı hesabı açması kesinlikle yasaktır.
        </p>
        <p>
          Kullanıcı, kayıt sırasında verdiği yaş bilgisinin doğru, güncel ve kendisine ait olduğunu beyan eder. Yanlış, eksik veya yanıltıcı yaş bilgisi verilmesi halinde doğabilecek tüm sorumluluk kullanıcıya aittir.
        </p>
        <p>
          Meylox, yaş şartını karşılamadığı tespit edilen hesapları önceden bildirimde bulunmaksızın inceleme, geçici olarak askıya alma, kısıtlama veya kalıcı olarak kapatma hakkını saklı tutar.
        </p>

        <h2>4. Hesap Oluşturma</h2>
        <p>
          Kullanıcı, hesap oluştururken doğru, güncel ve kendisine ait bilgileri paylaşmakla yükümlüdür. Sahte kimlik kullanmak, başka bir kişiyi taklit etmek veya yanıltıcı bilgilerle hesap oluşturmak yasaktır.
        </p>

        <h2>5. Kullanıcı Sorumlulukları</h2>
        <p>
          Kullanıcılar, platform üzerinde gerçekleştirdikleri tüm işlemlerden, paylaştıkları içeriklerden ve diğer kullanıcılarla kurdukları iletişimden şahsen sorumludur.
        </p>
        <ul>
          <li>Diğer kullanıcılara saygılı davranmak,</li>
          <li>Yanıltıcı bilgi paylaşmamak,</li>
          <li>Platform güvenliğini tehlikeye atmamak,</li>
          <li>Topluluk kurallarına uymak,</li>
          <li>Yasalara aykırı faaliyetlerde bulunmamak kullanıcının sorumluluğundadır.</li>
        </ul>

        <h2>6. Hesap Güvenliği</h2>
        <p>
          Kullanıcı, hesabına ait giriş bilgilerinin güvenliğinden sorumludur. Şifrenin üçüncü kişilerle paylaşılması, hesabın izinsiz kullanımına neden olabilir.
        </p>

        <h2>7. Yasaklı Davranışlar</h2>
        <p>Meylox üzerinde aşağıdaki davranışlar kesinlikle yasaktır:</p>
        <ul>
          <li>Hakaret, tehdit, taciz veya zorbalık,</li>
          <li>Spam mesaj gönderimi,</li>
          <li>Dolandırıcılık veya para isteme girişimleri,</li>
          <li>Sahte hesap oluşturma,</li>
          <li>Başka bir kişiyi taklit etme,</li>
          <li>Yetişkin içerik paylaşımı,</li>
          <li>Nefret söylemi, ırkçılık veya ayrımcılık,</li>
          <li>Şiddet, yasa dışı faaliyet veya zararlı bağlantı paylaşımı,</li>
          <li>Bot, otomasyon veya kötü amaçlı yazılım kullanımı,</li>
          <li>Platformun teknik altyapısına zarar vermeye çalışma.</li>
        </ul>

        <h2>8. Mesajlaşma Kuralları</h2>
        <p>
          Meylox üzerinde mesajlaşma; arkadaşlık, dil pratiği ve kültürel iletişim amacıyla kullanılmalıdır. Kullanıcıların rahatsız edici, ısrarcı, uygunsuz veya kötü niyetli mesajlar göndermesi yasaktır.
        </p>

        <h2>9. Fotoğraf ve Profil İçeriği</h2>
        <p>
          Kullanıcıların profil fotoğrafları ve paylaştıkları görseller topluluk kurallarına uygun olmalıdır. Şiddet, çıplaklık, cinsel içerik, nefret sembolleri, sahte kimlik kullanımı veya başka bir kişiye ait görsellerin izinsiz kullanımı yasaktır.
        </p>

        <h2>10. Spam ve Ticari Kullanım</h2>
        <p>
          Platform üzerinde izinsiz reklam, toplu mesaj, link paylaşımı, ürün satışı, yatırım tavsiyesi, bahis yönlendirmesi, kripto para dolandırıcılığı veya benzeri ticari faaliyetler yasaktır.
        </p>

        <h2>11. Şikayet, Uyarı ve Moderasyon Sistemi</h2>
        <p>
          Meylox, kullanıcı güvenliğini ve topluluk kalitesini korumak amacıyla çok aşamalı bir moderasyon sistemi uygulayabilir. Topluluk kurallarını ihlal ettiği tespit edilen kullanıcılara durumun niteliğine göre uyarı verilebilir.
        </p>
        <p>
          Uygunsuz profil bilgileri, rahatsız edici davranışlar veya topluluk kurallarına aykırı içerikler nedeniyle kullanıcıya uyarı verilebilir. Uygunsuzluğun devam etmesi halinde Meylox ek kısıtlama uygulayabilir.
        </p>
        <p>
          Uygunsuz profiller, verilen uyarılara rağmen düzeltilmediği takdirde üçüncü uyarı sonrasında kalıcı olarak platformdan uzaklaştırılabilir. Meylox, ağır ihlallerde uyarı sürecini beklemeden doğrudan kalıcı yaptırım uygulama hakkını saklı tutar.
        </p>

        <h2>12. Hesap Kısıtlama ve Kalıcı Ban</h2>
        <p>
          Meylox; topluluk kurallarını ihlal eden, platform güvenliğini tehdit eden veya diğer kullanıcıların deneyimini olumsuz etkileyen hesapları uyarma, geçici olarak kısıtlama, askıya alma veya kalıcı olarak platformdan uzaklaştırma hakkını saklı tutar.
        </p>
        <p>
          Şiddet, tehdit, dolandırıcılık, sahte kimlik kullanımı, yetişkin içerik paylaşımı, 18 yaş altı hesap kullanımı veya kullanıcı güvenliğini tehlikeye atan ağır ihlaller doğrudan kalıcı ban ile sonuçlanabilir.
        </p>

        <h2>13. Fikri Mülkiyet Hakları</h2>
        <p>
          MEYLOX adı, logosu, Hayat Ağacı marka unsuru, tasarımları, arayüz bileşenleri, yazılımları, metinleri, grafik öğeleri ve tüm platform içerikleri ilgili fikri mülkiyet hakları kapsamında korunmaktadır.
        </p>

        <h2>14. Kullanıcı İçerikleri</h2>
        <p>
          Kullanıcılar platforma yükledikleri veya paylaştıkları içeriklerden kendileri sorumludur. Kullanıcı, paylaştığı içeriğin yasalara, üçüncü kişilerin haklarına ve Meylox kurallarına aykırı olmadığını kabul eder.
        </p>

        <h2>15. Hizmet Değişiklikleri</h2>
        <p>
          Meylox, platformu geliştirmek amacıyla özellik ekleme, kaldırma, değiştirme, geçici olarak durdurma veya tamamen sonlandırma hakkını saklı tutar.
        </p>
        <p>
          Platformun ücretsiz veya ek özelliklerinde zaman içinde değişiklik yapılabilir. Meylox, hizmetin güvenliği, sürdürülebilirliği ve kullanıcı deneyimini geliştirmek amacıyla iç sistemlerde ve özelliklerde değişiklik yapma hakkını saklı tutar.
        </p>

        <h2>16. Sorumluluk Sınırları</h2>
        <p>
          Meylox, kullanıcılar arasında gerçekleşen özel iletişimlerden, kullanıcıların paylaştığı bilgilerin doğruluğundan veya kullanıcılar arasında doğabilecek anlaşmazlıklardan doğrudan sorumlu değildir.
        </p>

        <h2>17. Uluslararası Kullanım</h2>
        <p>
          Meylox global bir platformdur. Kullanıcılar, bulundukları ülkenin yerel yasalarına uymakla yükümlüdür. Bir kullanıcının bulunduğu ülkede belirli bir kullanım yasaksa, bu sorumluluk kullanıcıya aittir.
        </p>

        <h2>18. Ücretsiz Kullanım ve Gelecekteki Premium Özellikler</h2>
        <p>
          Meylox’a kayıt olmak ücretsizdir ve platformun temel kullanım özelliklerinin her zaman ücretsiz kalması hedeflenmektedir. Kullanıcılar, temel arkadaşlık, dil öğrenme ve kültür paylaşımı amacına yönelik ana hizmetlerden ücretsiz şekilde yararlanabilir.
        </p>
        <p>
          Meylox ileride isteğe bağlı premium özellikler, ek avantajlar, gelişmiş filtreler, profil öne çıkarma, reklamsız kullanım veya benzeri ek hizmetler sunabilir. Bu tür premium özellikler kullanıma sunulduğunda, ilgili kapsam, ücretlendirme, iptal ve kullanım şartları ayrıca kullanıcıya bildirilecektir.
        </p>
        <p>
          Premium özellikler sunulsa dahi Meylox’a kayıt olmak ücretsiz kalacaktır. Premium üyelik, kullanıcıya topluluk kurallarından muafiyet sağlamaz.
        </p>

        <h2>19. Güncellemeler</h2>
        <p>
          Meylox, Kullanım Şartları’nı zaman zaman güncelleyebilir. Güncellenmiş şartlar platformda yayınlandığı tarihten itibaren geçerli olur.
        </p>

        <h2>20. İletişim</h2>
        <p>
          Meylox ile ilgili resmi iletişim kanalları ileride platform üzerinde ayrıca duyurulacaktır. V2 sürümünde resmi iletişim adresi olarak info@meylox.com kullanılabilir ve bu sayfaya iletişim bölümü eklenebilir.
        </p>

        <h2>21. Yürürlük</h2>
        <p>
          Bu Kullanım Şartları, kullanıcının Meylox’a erişmesi veya hesap oluşturmasıyla birlikte yürürlüğe girer.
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