/* =========================================================================
   İçerik Yönetim Sistemleri — Kahoot Çalışma Veri Bankası
   Kaynak: Yalnızca Gemini Notebook ("Yeni Başlayanlar İçin WordPress Eğitimi 2026")
   Eski vize notlarıyla karıştırılmamıştır.
   ========================================================================= */

window.STUDY_TOPICS = [
  { id: 'temeller', label: 'WordPress.org & Temeller', short: 'Temeller', icon: '🌐' },
  { id: 'hostinger', label: 'Hostinger & Kurulum', short: 'Hostinger', icon: '🖥️' },
  { id: 'eklentiler', label: 'WP Admin & Eklentiler', short: 'Eklentiler', icon: '🧩' },
  { id: 'tema', label: 'Blocksy & Şablonlar', short: 'Tema/Şablon', icon: '🎨' },
  { id: 'elementor', label: 'Elementor Editörü', short: 'Elementor', icon: '⚡' },
  { id: 'responsive', label: 'Mobil (Responsive)', short: 'Responsive', icon: '📱' },
  { id: 'wpforms', label: 'WPForms & İletişim', short: 'WPForms', icon: '✉️' },
  { id: 'menuler', label: 'Sayfa, Menü & Header/Footer', short: 'Menü/Header', icon: '🧭' },
  { id: 'domain', label: 'Alan Adı, DNS & E-posta', short: 'Domain/DNS', icon: '🔗' },
];

/*
  Soru tipi:
  - "mcq": 4 şıklı klasik Kahoot sorusu (Üçgen, Baklava, Daire, Kare)
  - "tf":  2 şıklı Doğru / Yanlış hızlı Kahoot sorusu
  answerIndex: options dizisindeki doğru cevabın 0 tabanlı indeksi
  tags: ['shortcut'] | ['number'] | ['trap'] gibi özel alt filtreler
*/
window.QUESTION_BANK = [
  // ================= 1. WORDPRESS.ORG VS .COM & TEMELLER (6) =================
  {
    id: 'q1',
    topic: 'temeller',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'İnternetteki tüm web sitelerinin neredeyse yarısını oluşturan ücretsiz ve açık kaynaklı WordPress sürümü hangisidir?',
    options: ['WordPress.org', 'WordPress.com', 'WordPress Pro', 'Hostinger AI'],
    answerIndex: 0,
    explanation: 'WordPress.org ücretsiz ve açık kaynaklı yazılımın indirildiği platformdur; uygun fiyatlı bir hosting hizmetinde çalıştırılarak tam kontrol sunar.'
  },
  {
    id: 'q2',
    topic: 'temeller',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'WordPress.com hakkında aşağıdakilerden hangisi doğrudur?',
    options: [
      'Aynı yazılım üzerine kurulu barındırma planları satan kâr amacı güden şirkettir',
      'Kendi sunucuna ücretsiz indirilip kurulan açık kaynak deposudur',
      'Tüm ucuz planlarında sınırsız özel eklenti ve tema yükleme izni verir',
      'Sadece Elementor eklentisiyle çalışan masaüstü programıdır'
    ],
    answerIndex: 0,
    explanation: 'WordPress.com barındırma planları satan kâr amacı güden bir şirkettir. Ucuz planları sınırlıdır; özel tema ve eklenti yüklemek için pahalı paketlere geçmek gerekir.'
  },
  {
    id: 'q3',
    topic: 'temeller',
    type: 'tf',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'WordPress.com\'un ucuz planlarında herhangi bir ek ücret ödemeden özel tema ve eklenti yüklenebilir.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 1,
    explanation: 'Yanlış. WordPress.com\'un ucuz planları oldukça sınırlıdır; özel tema ve eklenti yüklemek için daha pahalı paketlere yükseltmek gerekir.'
  },
  {
    id: 'q4',
    topic: 'temeller',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Kaynakta anlatılan 5 adımlı web sitesi kurulum sürecinin ilk adımı hangisidir?',
    options: [
      'Barındırma (hosting) hizmetini kurmak',
      'Ücretsiz şablon içe aktarmak',
      'Kurumsal e-posta adresini oluşturmak',
      'İletişim formunu test etmek'
    ],
    answerIndex: 0,
    explanation: '5 adım sırası: 1) Hosting kurmak, 2) Geçici alan adıyla WordPress kurmak, 3) Tema & şablon yüklemek, 4) Siteyi özelleştirmek, 5) Ücretsiz alan adını bağlayıp e-posta kurmak.'
  },
  {
    id: 'q5',
    topic: 'temeller',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Başlangıçta WordPress neden "geçici alan adı" (temporary domain) üzerinde kurulur?',
    options: [
      'Alan adı seçimi tamamlanana kadar site yapım sürecini engellememesi için',
      'Geçici alan adları Google\'da kalıcı alan adlarından üstte çıktığı için',
      'Sadece geçici alan adlarıyla LiteSpeed Cache çalışabildiği için',
      'Elementor yalnızca geçici alan adlarını desteklediği için'
    ],
    answerIndex: 0,
    explanation: 'Geçici alan adı, isim seçimiyle vakit kaybetmeden sitenin tasarım ve içerik kurulumuna hemen başlamayı sağlar; kalıcı alan adı son adımda bağlanır.'
  },
  {
    id: 'q6',
    topic: 'temeller',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Web sitesi dosyalarının depolandığı ve sitenin 7/24 çevrimiçi kalmasını sağlayan sunucu kiralama hizmetine ne denir?',
    options: ['Barındırma (Hosting)', 'Alan adı (Domain)', 'Alt Bilgi (Footer)', 'Şablon (Template)'],
    answerIndex: 0,
    explanation: 'Hosting, site dosyalarının barındırıldığı ve ziyaretçilere kesintisiz erişim sunan sunucu hizmetidir. Domain ise sitenin internet üzerindeki adresidir.'
  },

  // ================= 2. HOSTINGER, PLANLAR & SUNUCU (8) =================
  {
    id: 'q7',
    topic: 'hostinger',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Eğitimde WordPress.org tarafından resmi olarak önerilen ve bütçe dostu olarak seçilen barındırma sağlayıcısı hangisidir?',
    options: ['Hostinger', 'WordPress.com', 'Wix Studio', 'Shopify'],
    answerIndex: 0,
    explanation: 'Kaynakta uygun fiyatlı olması (~ayda 3 dolar civarı), kolaylığı ve WordPress.org\'un resmi önerileri arasında yer alması nedeniyle Hostinger kullanılmıştır.'
  },
  {
    id: 'q8',
    topic: 'hostinger',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['number'],
    question: 'Hostinger "Premium" planı aşağıdakilerden hangilerini kapsar?',
    options: [
      '3 web sitesi, ilk yıl 1 ücretsiz alan adı ve e-posta',
      'Sınırsız web sitesi ve günlük yedekleme',
      'Sadece 1 web sitesi, alan adı hariç',
      '10 web sitesi ve ücretsiz ömür boyu alan adı'
    ],
    answerIndex: 0,
    explanation: 'Premium plan 3 web sitesi, ilk yıl için 1 ücretsiz alan adı ve e-posta içerir. Sınırsız web sitesi ve günlük yedekleme ise Unlimited planında yer alır.'
  },
  {
    id: 'q9',
    topic: 'hostinger',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Hostinger "Unlimited" planı, Premium plana ek olarak hangi iki özelliği sunar?',
    options: [
      'Sınırsız web sitesi ve günlük yedekleme',
      'Ücretsiz WordPress.com aboneliği ve VIP tema paketi',
      'Ömür boyu ücretsiz domain ve sınırsız telefon desteği',
      'Otomatik Google reklam kredisi ve SSL\'siz hızlı mod'
    ],
    answerIndex: 0,
    explanation: 'Unlimited planı, Premium plana kıyasla sınırsız sayıda web sitesi barındırma ve günlük yedekleme özelliklerini ekler.'
  },
  {
    id: 'q10',
    topic: 'hostinger',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['number', 'trap'],
    question: 'Hostinger\'da ücretsiz alan adı hakkı ve indirim kuponunu birlikte alabilmek için kayıt süresi EN AZ kaç ay seçilmelidir?',
    options: ['12 ay', '1 ay', '3 ay', '6 ay'],
    answerIndex: 0,
    explanation: '1 aylık planda ücretsiz alan adı alınamaz ve indirim kuponu kullanılamaz. Her ikisi için sürenin en az 12 ay seçilmesi gerekir (en fazla 48 ay).'
  },
  {
    id: 'q11',
    topic: 'hostinger',
    type: 'tf',
    difficulty: 'easy',
    tags: ['number', 'trap'],
    question: 'Hostinger\'da 1 aylık plan seçildiğinde de ücretsiz alan adı ve indirim kuponu tanımlanır.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 1,
    explanation: 'Yanlış. Ücretsiz alan adı ve indirim kodu için kayıt süresinin en az 12 ay olması şarttır.'
  },
  {
    id: 'q12',
    topic: 'hostinger',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['number'],
    question: 'Hostinger\'ın sunduğu para iade garantisi süresi kaç gündür?',
    options: ['30 gün', '7 gün', '14 gün', '90 gün'],
    answerIndex: 0,
    explanation: 'Hostinger planlarında 30 günlük para iade garantisi bulunmaktadır.'
  },
  {
    id: 'q13',
    topic: 'hostinger',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'WordPress kurulumunda sunucu konumu (örnekte Massachusetts) neye göre belirlenmelidir?',
    options: [
      'Hedef ziyaretçilere en yakın bölge seçilmelidir',
      'Her zaman Avrupa dışındaki en uzak bölge seçilmelidir',
      'E-posta adresinin kayıtlı olduğu ülkeye göre rastgele seçilir',
      'Yalnızca hosting şirketinin merkez ofisi seçilmelidir'
    ],
    answerIndex: 0,
    explanation: 'Ziyaretçilere en yakın sunucu konumunu seçmek, veri mesafesini kısaltarak sayfa yükleme hızını artırır.'
  },
  {
    id: 'q14',
    topic: 'hostinger',
    type: 'mcq',
    difficulty: 'hard',
    tags: ['trap'],
    question: 'Hostinger\'ın yapay zeka (AI) site oluşturucusu yerine neden "sıfırdan oluştur" seçeneği tercih edilmelidir?',
    options: [
      'AI oluşturucu header, menü ve footer\'ı kendi temasına kilitleyip tasarım kontrolünü kısıtlar',
      'AI oluşturucu web sitesini internette yayımlayamaz',
      'AI oluşturucu yalnızca 1 aylık planlarda çalışır',
      'Sıfırdan oluşturmak ücretsiz alan adı süresini 2 yıla çıkarır'
    ],
    answerIndex: 0,
    explanation: 'AI site oluşturucu üst bilgi (header), menü ve alt bilgiyi (footer) kendi temasına kilitler; tema değiştirince site bozulabilir ve tasarım özgürlüğü azalır.'
  },

  // ================= 3. WP ADMIN, EKLENTİ TEMİZLİĞİ & LITESPEED (7) =================
  {
    id: 'q15',
    topic: 'eklentiler',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['shortcut'],
    question: 'WordPress yönetim paneline doğrudan tarayıcı adres çubuğundan girmek için alan adının sonuna ne eklenir?',
    options: ['/wp-admin', '/hpanel', '/dashboard-pro', '/elementor'],
    answerIndex: 0,
    explanation: 'WordPress paneline girişin iki yolu vardır: alan adı sonuna /wp-admin eklemek veya Hostinger hPanel > Web siteleri > WP admin düğmesini tıklamak.'
  },
  {
    id: 'q16',
    topic: 'eklentiler',
    type: 'tf',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'Güvenlik ve düzenli yönetim için WordPress giriş bilgileri, Hostinger hesap bilgilerinden ayrı tutulmalıdır.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 0,
    explanation: 'Doğru. Kaynakta WordPress yönetici giriş bilgilerinin Hostinger hesap bilgilerinden ayrı tutulması açıkça önerilir.'
  },
  {
    id: 'q17',
    topic: 'eklentiler',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'Aşağıdaki eklentilerden hangisi temiz başlangıç için SİLİNMEMELİDİR?',
    options: ['LiteSpeed Cache', 'Hostinger Reach', 'Hostinger Tools', 'Hostinger EC onboarding'],
    answerIndex: 0,
    explanation: 'LiteSpeed Cache site hızını artırdığı için saklanır; sadece tasarım sırasında geçici devre dışı bırakılır. Diğer üç Hostinger eklentisi kaldırılır.'
  },
  {
    id: 'q18',
    topic: 'eklentiler',
    type: 'mcq',
    difficulty: 'hard',
    tags: ['trap'],
    question: 'Hostinger EC (Easy) Onboarding eklentisi özellikle neden kaldırılmalıdır?',
    options: [
      'Özel oluşturma deneyimine müdahale edip yapay zeka oluşturucuya yönlendirebilir',
      'LiteSpeed Cache ile aynı klasöre kurulduğu için sitenin veritabanını siler',
      'Ücretsiz alan adını 48 saat sonra otomatik iptal eder',
      'Blocksy temasının renklerini siyah-beyaza çevirir'
    ],
    answerIndex: 0,
    explanation: 'Easy Onboarding (EC onboarding) özel kurulum deneyimine müdahale edip kullanıcıyı Hostinger\'ın yapay zeka oluşturucusuna yönlendirebilir.'
  },
  {
    id: 'q19',
    topic: 'eklentiler',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'Siteyi tasarlarken LiteSpeed Cache eklentisine nasıl müdahale edilmelidir?',
    options: [
      'Geçici olarak devre dışı bırakılıp site tamamlanınca tekrar etkinleştirilmelidir',
      'Diğer Hostinger eklentileriyle birlikte tamamen silinmelidir',
      'Sadece mobilde gizlenmelidir',
      'Tasarım boyunca açık tutulup site yayına girince silinmelidir'
    ],
    answerIndex: 0,
    explanation: 'Düzenleme yaparken önbelleğin eski sürümü göstermesini engellemek için LiteSpeed Cache geçici kapatılır; site bittikten sonra hız için tekrar açılır.'
  },
  {
    id: 'q20',
    topic: 'eklentiler',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'LiteSpeed Cache eklentisinin temel işlevi nedir?',
    options: [
      'Web sitesinin yükleme hızını artırmak (önbellekleme)',
      'Sitenin iletişim formlarını oluşturmak',
      'Alan adı DNS kayıtlarını e-postayla doğrulamak',
      'Logo dosyalarını şeffaf PNG formatına dönüştürmek'
    ],
    answerIndex: 0,
    explanation: 'LiteSpeed Cache bir önbellekleme (caching) eklentisidir; sayfaları önbelleğe alarak ziyaretçilere çok daha hızlı sunulmasını sağlar.'
  },
  {
    id: 'q21',
    topic: 'eklentiler',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['shortcut'],
    question: 'WordPress Toplu İşlemler menüsünde gereksiz eklentileri temizlemenin doğru sırası hangisidir?',
    options: [
      'Önce Devre dışı bırak > Uygula, sonra Sil > Uygula',
      'Doğrudan Sil > Uygula, sonra Güncelle',
      'Önce Yayınla, sonra Taslağa al',
      'Önce Medya Kütüphanesini boşalt, sonra eklentileri kapat'
    ],
    answerIndex: 0,
    explanation: 'Etkin bir eklenti doğrudan silinemez; önce Toplu İşlemler\'den Devre dışı bırak + Uygula yapılır, ardından Sil + Uygula ile kaldırılır.'
  },

  // ================= 4. BLOCKSY TEMA & ŞABLONLAR (6) =================
  {
    id: 'q22',
    topic: 'tema',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'Web sitesi tasarımında "Tema" ile "Şablon" arasındaki temel fark nedir?',
    options: [
      'Tema genel tasarım sistemini; şablon temanın üzerine kurulu hazır sayfa setini belirler',
      'Tema yalnızca iletişim formunu; şablon yalnızca logoyu kontrol eder',
      'Tema ücretlidir; şablon her zaman WordPress çekirdeğiyle birlikte gelir',
      'İkisi de aynı şeydir, sadece WordPress.com\'da şablon denir'
    ],
    answerIndex: 0,
    explanation: 'Tema; yazı tipleri, renkler, üst/alt bilgi ve genel düzen mimarisini yönetir. Şablon ise içe aktarılıp düzenlenebilen hazır sayfa setidir.'
  },
  {
    id: 'q23',
    topic: 'tema',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Eğitimde Astra yerine "Blocksy" (notlarda Bloxy) temasının tercih edilme nedeni hangisidir?',
    options: [
      'Ücretsiz sürümde görsel üst/alt bilgi oluşturucu, site geneli renk/yazı tipi kontrolü ve modern şablonlar sunması',
      'Hostinger yapay zeka oluşturucusuna kilitli tek tema olması',
      'WordPress eklentilerine ihtiyaç duymadan alan adı satması',
      'Sadece karanlık mod web siteleri üretmesi'
    ],
    answerIndex: 0,
    explanation: 'Astra da popüler bir alternatiftir; ancak Blocksy\'nin ücretsiz sürümü görsel header/footer oluşturucu ve tutarlı, modern şablonlar sunar.'
  },
  {
    id: 'q24',
    topic: 'tema',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Blocksy temasında "Başlangıç Siteleri (Starter Sites)" sekmesine erişmek için hangi yardımcı eklenti etkinleştirilir?',
    options: ['Blocksy Companion', 'LiteSpeed Cache', 'WPForms Lite', 'Hostinger Tools'],
    answerIndex: 0,
    explanation: 'Görünüm > Temalar üzerinden Blocksy kurulup etkinleştirildikten sonra Blocksy Companion eklentisi aktifleştirilir ve Başlangıç Siteleri açılır.'
  },
  {
    id: 'q25',
    topic: 'tema',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Başlangıç Siteleri sekmesinde ücretsiz Elementor şablonlarını listelemek için hangi iki filtre uygulanır?',
    options: [
      'Oluşturucu = Elementor, Plan = Ücretsiz',
      'Oluşturucu = Gutenberg, Plan = Pro',
      'Oluşturucu = Canva, Plan = Premium',
      'Oluşturucu = Hostinger AI, Plan = Unlimited'
    ],
    answerIndex: 0,
    explanation: 'Pro etiketli şablonlar ücretlidir. Elementor ile düzenlenebilecek ücretsiz şablonları görmek için Oluşturucu: Elementor ve Plan: Ücretsiz seçilir.'
  },
  {
    id: 'q26',
    topic: 'tema',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Eğitimde Blocksy Başlangıç Siteleri içinden örnek olarak içe aktarılan portfolyo şablonunun adı nedir?',
    options: ['Personaj (Persona)', 'Agency Pro', 'Astra Store', 'Portfolio X'],
    answerIndex: 0,
    explanation: 'Kaynakta ücretsiz Elementor uyumlu "Personaj" (Persona) portfolyo şablonu ön izlenip içe aktarılmıştır.'
  },
  {
    id: 'q27',
    topic: 'tema',
    type: 'tf',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'WordPress\'e giriş yapılmışken üstte görünen siyah yönetim çubuğunu normal ziyaretçiler de görür.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 1,
    explanation: 'Yanlış. Siyah üst çubuk yalnızca oturum açmış kullanıcılara görünür; gizli sekme açarak gerçek ziyaretçi görünümü test edilebilir.'
  },

  // ================= 5. ELEMENTOR GÖRSEL SAYFA DÜZENLEYİCİ (9) =================
  {
    id: 'q28',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Elementor\'da sayfalar, içlerinde başlık, metin, düğme veya başka kutular barındıran hangi temel yapı bloklarından oluşur?',
    options: ['Kapsayıcılar (Containers)', 'Veritabanı Tabloları', 'Eklenti Paketleri', 'DNS Kayıtları'],
    answerIndex: 0,
    explanation: 'Elementor sayfa mimarisi iç içe geçebilen kapsayıcılardan (containers) oluşur; başlık, metin bloğu, düğme ve görsel gibi öğeler bunların içinde yer alır.'
  },
  {
    id: 'q29',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['shortcut'],
    question: 'Elementor düzenleyicisinde yapılan son değişikliği geri almak (Undo) için hangi klavye kısayolu kullanılır?',
    options: ['Ctrl+Z (Mac: Cmd+Z)', 'Ctrl+I (Mac: Cmd+I)', 'Ctrl+S (Mac: Cmd+S)', 'Ctrl+P (Mac: Cmd+P)'],
    answerIndex: 0,
    explanation: 'Geri alma (Undo) kısayolu Windows\'ta Ctrl+Z, Mac\'te Cmd+Z\'dir.'
  },
  {
    id: 'q30',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['shortcut'],
    question: 'Elementor\'da sayfadaki kapsayıcı ve öğe hiyerarşisini gösteren "Yapı Paneli"ni (Structure Panel) hangi kısayol açar?',
    options: ['Ctrl+I (Mac: Cmd+I)', 'Ctrl+Z (Mac: Cmd+Z)', 'Ctrl+E (Mac: Cmd+E)', 'Ctrl+M (Mac: Cmd+M)'],
    answerIndex: 0,
    explanation: 'Yapı Paneli (Structure Panel) Windows\'ta Ctrl+I, Mac\'te Cmd+I ile açılır; iç içe kapsayıcıları kolayca seçip yönetmeyi sağlar.'
  },
  {
    id: 'q31',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Sol üstteki "+" düğmesinden yeni bir öğeyi sayfaya sürüklerken, öğenin bırakılacağı yeri hangi görsel işaret gösterir?',
    options: ['Pembe çubuk', 'Yanıp sönen kırmızı çerçeve', 'Siyah daire', 'Gri kilit simgesi'],
    answerIndex: 0,
    explanation: 'Elementor\'da öğe sürüklerken çıkan pembe çubuk (bırakma çizgisi), yeni öğenin tam olarak hangi konuma yerleşeceğini gösterir.'
  },
  {
    id: 'q32',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'hard',
    tags: ['trap'],
    question: 'Elementor\'da bir görsele tıklandığında tek öğe yerine TÜM BÖLÜM seçiliyorsa, o görsel nedir?',
    options: [
      'Bir arka plan görselidir',
      'Kilitli bir tema logosudur',
      'Mobilde gizlenmiş bir simgedir',
      'WPForms eklenti alanıdır'
    ],
    answerIndex: 0,
    explanation: 'Standart görsel tek bir öğe olarak seçilirken, tüm bölüm seçiliyorsa o görsel kapsayıcının arka plan görselidir.'
  },
  {
    id: 'q33',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Elementor\'da bir bölümün arka plan görseli nereden değiştirilir?',
    options: [
      'Yapı Paneli\'nden kapsayıcı seçilip sol kenar çubuğundaki Stil (Style) sekmesinden',
      'WP Admin > Görünüm > Menüler sekmesinden',
      'Hostinger hPanel > E-postalar bölümünden',
      'Öğe ayarlarındaki Gelişmiş > Duyarlı sekmesinden'
    ],
    answerIndex: 0,
    explanation: 'Arka plan görselini değiştirmek için kapsayıcı (container) seçilir ve sol paneldeki Stil (Style) sekmesinden arka plan ayarları güncellenir.'
  },
  {
    id: 'q34',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Medya Kütüphanesi\'nden yeni bir görsel yüklerken SEO açısından özellikle hangi iki alan eklenmelidir?',
    options: [
      'Başlık ve Alt Metin (Alt Text)',
      'Dosya şifresi ve sunucu konumu',
      'Para iade süresi ve domain uzantısı',
      'Yazar şifresi ve önbellek kodu'
    ],
    answerIndex: 0,
    explanation: 'Görsellere Başlık ve Alt Metin (Alt Text) eklemek arama motoru optimizasyonu (SEO) ve erişilebilirlik için kritiktir.'
  },
  {
    id: 'q35',
    topic: 'elementor',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'Elementor\'da yapılan değişiklikler ziyaretçilere ne zaman görünür?',
    options: [
      'Sağ üstteki "Yayınla" (Publish) düğmesine basıldığında',
      'Her harf yazıldığı anda otomatik olarak',
      'Yalnızca LiteSpeed Cache silindiğinde',
      '48 saatlik DNS yayılmasının ardından'
    ],
    answerIndex: 0,
    explanation: 'Sağ üstteki "Yayınla (Publish)" düğmesine tıklanana kadar tüm değişiklikler taslak olarak kalır ve canlı sitede görünmez.'
  },
  {
    id: 'q36',
    topic: 'elementor',
    type: 'tf',
    difficulty: 'easy',
    tags: [],
    question: 'Elementor\'da düzenleyiciden çıkmadan sayfa değiştirmek için üst ortadaki sayfa adına tıklanabilir.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 0,
    explanation: 'Doğru. Üst çubuğun ortasındaki sayfa adına tıklayarak Elementor\'dan çıkmadan diğer sayfalara geçiş yapılabilir. Ayrıca öğelere sağ tıklayıp Sil veya Çoğalt (Duplicate) yapılabilir.'
  },

  // ================= 6. DUYARLI (RESPONSIVE) MOBİL TASARIM (6) =================
  {
    id: 'q37',
    topic: 'responsive',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['number'],
    question: 'Kaynakta belirtildiğine göre web sitesi ziyaretçilerinin yaklaşık ne kadarı mobil cihazlardan gelmektedir?',
    options: ['Yaklaşık yarısı (%50)', 'Yalnızca %5\'i', 'Tamamı (%100)', '%10\'undan azı'],
    answerIndex: 0,
    explanation: 'Ziyaretçilerin yaklaşık yarısı sitelere mobil cihazlardan ulaştığı için responsive (duyarlı) kontrol vazgeçilmezdir.'
  },
  {
    id: 'q38',
    topic: 'responsive',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'Elementor\'da bir ayarın yanında TELEFON / CİHAZ simgesi varsa bu ne anlama gelir?',
    options: [
      'Yapılan değişiklik yalnızca o an seçili cihaz düzeni için geçerlidir',
      'Ayar tüm cihazlarda aynı anda değiştirilecektir',
      'Öğe mobilde kalıcı olarak silinecektir',
      'Bu özellik yalnızca WordPress.com Pro\'da çalışır'
    ],
    answerIndex: 0,
    explanation: 'Cihaz simgeli ayarlar (örneğin tipografi boyutu veya hizalama) yalnızca seçili ekran boyutunu etkiler; masaüstü düzenini bozmaz.'
  },
  {
    id: 'q39',
    topic: 'responsive',
    type: 'mcq',
    difficulty: 'hard',
    tags: ['trap'],
    question: 'Elementor mobil görünümde bir başlığın METNİNİ değiştirirseniz masaüstü görünümünde ne olur?',
    options: [
      'Genel (global) olduğu için masaüstü ve tablette de aynı anda değişir',
      'Sadece mobilde değişir, masaüstünde eski metin kalır',
      'Masaüstü sürüm taslağa düşer',
      'Hiçbir değişiklik kaydedilmez'
    ],
    answerIndex: 0,
    explanation: 'Cihaz simgesi olmayan ayarlar ve metin içeriğinin kendisi globaldir; değiştirildiğinde tüm cihazlarda aynı anda güncellenir.'
  },
  {
    id: 'q40',
    topic: 'responsive',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Mobilde düzgün görünmeyen bir öğeyi gizlemek için Elementor\'da hangi sekme yolu izlenir?',
    options: [
      'Gelişmiş (Advanced) > Duyarlı (Responsive) > İlgili cihaz için gizle',
      'Stil (Style) > Arka Plan > Şeffaf yap',
      'Görünüm > Menüler > Kaldır',
      'İçerik > Bağlantı > Boş bırak'
    ],
    answerIndex: 0,
    explanation: 'Öğenin Gelişmiş sekmesinin en altındaki Duyarlı (Responsive) bölümünden masaüstü, tablet veya mobil görünürlüğü kapatılabilir.'
  },
  {
    id: 'q41',
    topic: 'responsive',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'Mobilde gizlenen bir öğe Elementor düzenleyicisi içinde ve canlı sitede nasıl görünür?',
    options: [
      'Düzenleyicide gri renkte görünür; canlı sitede tamamen gizlenir',
      'Düzenleyicide tamamen silinir; canlı sitede kırmızı görünür',
      'Her ikisinde de normal renklerle görünür',
      'Sadece Ctrl+I basılı tutulduğunda görünür'
    ],
    answerIndex: 0,
    explanation: 'Gizli öğe düzenleyicide soluk/gri görünür ki yönetici onu hâlâ düzenleyebilsin; ziyaretçilere sunulan canlı sitede ise gizlenir.'
  },
  {
    id: 'q42',
    topic: 'responsive',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Yayınlandıktan sonra gerçekçi telefon ekranı testi için kaynakta hangi tarayıcı aracı kullanılır?',
    options: [
      'Chrome Geliştirici Araçları (Cihaz değiştirme simgesi)',
      'hPanel DNS Yayılma Testi',
      'WPForms Bildirim Paneli',
      'Hostinger Reach Otomasyonu'
    ],
    answerIndex: 0,
    explanation: 'Yayınla sonrası ön izleme göz simgesiyle sayfa açılıp Chrome Geliştirici Araçları\'ndaki cihaz değiştirme simgesiyle (ör. iPhone) test edilir.'
  },

  // ================= 7. İLETİŞİM FORMU & WPFORMS (6) =================
  {
    id: 'q43',
    topic: 'wpforms',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Kişisel e-posta adresini doğrudan sitede yazmak yerine iletişim formu (WPForms) kullanmanın temel amacı nedir?',
    options: [
      'E-posta adresini herkese açık paylaşmadan gizli tutup güvenle mesaj almak',
      'Siteyi Elementor Canvas moduna geçirmek',
      'Ücretsiz .com alan adı süresini uzatmak',
      'Mobilde yazı boyutunu otomatik küçültmek'
    ],
    answerIndex: 0,
    explanation: 'İletişim formu ziyaretçilerin doğrudan size ulaşmasını sağlarken kişisel e-posta adresinizin açıkta görünmesini engeller.'
  },
  {
    id: 'q44',
    topic: 'wpforms',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'WPForms eklentisindeki "Açılır Menü (Dropdown)" alanı ziyaretçiye nasıl bir seçim imkânı tanır?',
    options: [
      'Sunulan listeden yalnızca tek bir seçenek belirleme',
      'Birden çok dosyayı aynı anda yükleme',
      'Listeden sınırsız onay kutusu işaretleme',
      'Serbest uzun paragraf yazma'
    ],
    answerIndex: 0,
    explanation: 'Açılır menü (dropdown) ziyaretçinin listeden yalnızca tek bir seçenek seçmesine izin verir. Uzun mesajlar için Büyük Metin alanı kullanılır.'
  },
  {
    id: 'q45',
    topic: 'wpforms',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'WPForms ile oluşturulan formda ziyaretçinin detaylı mesajını yazacağı alan türü hangisidir?',
    options: ['Büyük metin alanı', 'E-posta alanı', 'Açılır menü', 'Cihaz simgesi'],
    answerIndex: 0,
    explanation: 'E-posta alanı yalnızca geçerli e-posta kabul eder; mesajlar için ise Büyük Metin (Paragraph Text) alanı kullanılır.'
  },
  {
    id: 'q46',
    topic: 'wpforms',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['shortcut'],
    question: 'WPForms form bildirimleri varsayılan olarak hangi adrese gönderilir?',
    options: [
      'Site yönetici e-postasına (site_admin_email)',
      'Hostinger destek hattına (Kode)',
      'WordPress.org genel kutusuna',
      'Blocksy tema geliştiricisine'
    ],
    answerIndex: 0,
    explanation: 'Bildirimler varsayılan olarak site yönetici e-postasına (site_admin_email) gider; istenirse bildirim ayarlarından farklı bir adres tanımlanabilir.'
  },
  {
    id: 'q47',
    topic: 'wpforms',
    type: 'tf',
    difficulty: 'easy',
    tags: [],
    question: 'WPForms\'ta gönder düğmesinin metni (ör. "Mesajınızı Gönderin") Ayarlar > Genel bölümünden özelleştirilebilir.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 0,
    explanation: 'Doğru. WPForms içinde Ayarlar > Genel sekmesinden düğme metni kolayca özelleştirilebilir. Ayrıca Elementor\'da açılır pencere takılırsa WP Admin > WPForms menüsünden düzenlenir.'
  },
  {
    id: 'q48',
    topic: 'wpforms',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'Canlı sayfada iletişim formunu test ettikten sonra gelen kutusunun yanında özellikle hangi klasör kontrol edilmelidir?',
    options: ['Spam (İstenmeyen) klasörü', 'Çöp kutusundaki eklentiler', 'Medya Kütüphanesi', 'Hostinger hPanel logları'],
    answerIndex: 0,
    explanation: 'Otomatik form bildirimleri bazen gereksiz e-posta filtrelerine takılabildiği için test sonrası gelen kutusu ve spam klasörü mutlaka kontrol edilmelidir.'
  },

  // ================= 8. SAYFA, MENÜ, HEADER & FOOTER (6) =================
  {
    id: 'q49',
    topic: 'menuler',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['trap'],
    question: 'Üst bilgi (header) ve alt bilgiyi (footer) gizleyip TAMAMEN BOŞ bir sayfa sunan Elementor sayfa düzeni hangisidir?',
    options: ['Elementor Canvas', 'Elementor Tam Genişlik', 'Varsayılan', 'Blocksy Companion'],
    answerIndex: 0,
    explanation: 'Elementor Canvas tüm tema öğelerini (header ve footer dahil) gizler. Varsayılan ve Elementor Tam Genişlik ise üst ve alt bilgiyi korur.'
  },
  {
    id: 'q50',
    topic: 'menuler',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Temanın üst ve alt bilgisini korurken sayfa gövdesini tam genişlikte düzenlemeyi sağlayan sayfa ayarı hangisidir?',
    options: ['Elementor Tam Genişlik (Full Width)', 'Elementor Canvas', 'Basit İletişim Şablonu', 'Geçici Alan Adı'],
    answerIndex: 0,
    explanation: 'Elementor Tam Genişlik (ve Varsayılan) header ile footer\'ı korur; Canvas ise ikisini de kaldırır.'
  },
  {
    id: 'q51',
    topic: 'menuler',
    type: 'tf',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'WordPress\'te yeni bir sayfa yayınlandığında üst gezinme menüsüne otomatik olarak eklenir.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 1,
    explanation: 'Yanlış. Yeni sayfalar menüye otomatik eklenmez; WP Admin > Görünüm > Menüler > Tümünü Görüntüle yolundan seçilip "Menüye Ekle" ve "Menüyü Kaydet" yapılmalıdır.'
  },
  {
    id: 'q52',
    topic: 'menuler',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'WP Admin > Görünüm > Menüler ekranında bir sayfa öğesini hafif SAĞA kaydırmak ne sağlar?',
    options: [
      'Onu üstteki öğenin alt sayfası (sub-page) haline getirir',
      'Sayfayı menüden kalıcı olarak siler',
      'Sayfayı Elementor Canvas düzenine alır',
      'Sayfaya otomatik iletişim formu ekler'
    ],
    answerIndex: 0,
    explanation: 'Menüde öğeler sürükleyerek sıralanır; hafif sağa kaydırmak hiyerarşik bir alt sayfa (sub-page / açılır menü öğesi) oluşturur.'
  },
  {
    id: 'q53',
    topic: 'menuler',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Görünüm > Özelleştir (Header) alanında logo yüklerken hangi görsel özelliği önerilmektedir?',
    options: [
      'Şeffaf arka planlı PNG dosyası',
      'Beyaz çerçeveli ağır TIFF dosyası',
      'Düşük çözünürlüklü BMP dosyası',
      'Animasyonlu GIF dosyası'
    ],
    answerIndex: 0,
    explanation: 'Header alanında logo yüklerken şeffaf arka planlı PNG kullanılmalı, alt metne işletme adı yazılmalı ve yükseklik kaydırıcısı ayarlanmalıdır.'
  },
  {
    id: 'q54',
    topic: 'menuler',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Alt bilgi (Footer) telif hakkı alanında yılın her sene elle değiştirilmemesi için ne kullanılır?',
    options: [
      'Dinamik yıl parantezi (copyright / telif hakkı)',
      'Sabit metin olarak yalnızca "2026"',
      'Hostinger Reach eklentisi',
      'WPForms açılır menü alanı'
    ],
    answerIndex: 0,
    explanation: 'Tema yazarının demo telif metni silinir; dinamik yıl parantezi kullanılarak işletme adıyla birlikte güncel yıl otomatik gösterilir.'
  },

  // ================= 9. ALAN ADI, DOĞRULAMA, DNS & E-POSTA (7) =================
  {
    id: 'q55',
    topic: 'domain',
    type: 'tf',
    difficulty: 'easy',
    tags: ['trap'],
    question: 'Alan adı (domain) kaydında sahibi bilgileri yanlış girilirse alan adı askıya alınabilir.',
    options: ['Doğru', 'Yanlış'],
    answerIndex: 0,
    explanation: 'Doğru. Alan adı sahibi bilgileri (ad, e-posta, telefon, adres) doğru olmalıdır; gerekirse 6 haneli telefon doğrulama kodu istenir.'
  },
  {
    id: 'q56',
    topic: 'domain',
    type: 'mcq',
    difficulty: 'hard',
    tags: ['trap'],
    question: 'Satın alınan alan adının askıya alınmasını önlemek için kayıt sonrası mutlaka yapılması gereken kritik işlem nedir?',
    options: [
      'Gelen e-postadaki "verify email" doğrulama düğmesine tıklamak',
      'LiteSpeed Cache eklentisini tamamen silmek',
      'Alt bilgiye ikinci bir logo eklemek',
      'hPanel\'de geçici alan adını yeniden satın almak'
    ],
    answerIndex: 0,
    explanation: '"verify your email address to use your domain" başlıklı doğrulama e-postasındaki "verify email" düğmesine mutlaka tıklanmalıdır; yoksa alan adı askıya alınır.'
  },
  {
    id: 'q57',
    topic: 'domain',
    type: 'mcq',
    difficulty: 'easy',
    tags: ['number'],
    question: 'Alan adı değişikliklerinin (DNS yayılması / propagation) internet genelinde tamamen aktif olması en fazla ne kadar sürebilir?',
    options: ['48 saat', '15 dakika', '6 saat', '14 gün'],
    answerIndex: 0,
    explanation: 'Alan adı durumu bir süre "pending" (beklemede) görünebilir; DNS yayılması dünya genelinde 48 saate kadar sürebilir.'
  },
  {
    id: 'q58',
    topic: 'domain',
    type: 'mcq',
    difficulty: 'medium',
    tags: ['shortcut'],
    question: '48 saat geçmesine rağmen alan adı hâlâ çalışmıyorsa hPanel\'den başvurulacak Hostinger yapay zeka sohbet aracı hangisidir?',
    options: ['Kode', 'Blocksy Companion', 'WordPress AI', 'WPForms Bot'],
    answerIndex: 0,
    explanation: 'Kaynakta 48 saat sonunda sorun sürerse sağ üstteki temsilci düğmesinden Hostinger yapay zeka sohbeti "Kode" ile görüşülmesi önerilir.'
  },
  {
    id: 'q59',
    topic: 'domain',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Kurumsal e-posta (ör. hello@siteadi.com) Hostinger hPanel\'de hangi bölümden oluşturulur?',
    options: [
      'E-postalar > Ücretsiz başlat / Posta kutusu oluştur',
      'Görünüm > Özelleştir > Üst Bilgi',
      'Elementor > Gelişmiş > Duyarlı',
      'WP Admin > Eklentiler > Yeni Ekle'
    ],
    answerIndex: 0,
    explanation: 'hPanel > E-postalar bölümünden alan adı seçilir, ücretsiz iş e-postası başlatılır, adres ön eki (ör. hello@...) ve şifre belirlenerek posta kutusu açılır.'
  },
  {
    id: 'q60',
    topic: 'domain',
    type: 'mcq',
    difficulty: 'easy',
    tags: [],
    question: 'Yeni bir alan adı (domain) seçerken kaynakta özellikle hangi isim ve uzantı önerilmiştir?',
    options: [
      'Kısa, akılda kalıcı isim ve .com uzantısı',
      'Çok uzun, tireli isim ve .xyz uzantısı',
      'Sadece rakamlardan oluşan geçici adres',
      'Her zaman /wp-admin ile biten adres'
    ],
    answerIndex: 0,
    explanation: 'Marka güveni ve akılda kalıcılık için kısa, hatırlaması kolay bir isim ve .com uzantısı önerilmektedir.'
  },
  {
    id: 'q61',
    topic: 'domain',
    type: 'mcq',
    difficulty: 'medium',
    tags: [],
    question: 'Geçici alan adını pakete dahil ücretsiz kalıcı alan adına bağlamak için hPanel\'de hangi yol izlenir?',
    options: [
      'Web siteleri > Mevcut alan adı geçicidir > Alan adını bağla',
      'Eklentiler > Toplu İşlemler > Değiştir',
      'Görünüm > Temalar > Tema Ekle',
      'WPForms > Ayarlar > Genel'
    ],
    answerIndex: 0,
    explanation: 'hpanel.hostinger.com adresinden Web siteleri > Mevcut alan adı geçicidir > Alan adını bağla adımıyla kalıcı alan adı tanımlanır.'
  },
];

/* ================= 5 ADIMDA KURULUM SIRALAMA MINI OYUNU ================= */
window.ORDER_CHALLENGES = [
  {
    id: 'order-5-steps',
    shortTitle: '5 Adımda Kurulum',
    title: '5 Adımda Web Sitesi Kurulum Metodolojisi',
    description: 'Sıfırdan bir WordPress sitesi kurarken izlenen 5 ana aşamayı doğru sırayla seçin:',
    steps: [
      { id: 1, text: 'Barındırma (hosting) hizmetini kurmak' },
      { id: 2, text: 'WordPress\'i geçici bir alan adı üzerinde kurmak' },
      { id: 3, text: 'Ücretsiz bir tema (Blocksy) yükleyip şablon içe aktarmak' },
      { id: 4, text: 'Mobil sürüm ve iletişim formu dahil siteyi özelleştirmek' },
      { id: 5, text: 'Ücretsiz alan adını bağlayıp kurumsal e-postayı kurmak' },
    ]
  },
  {
    id: 'order-plugins',
    shortTitle: 'Eklenti Temizleme',
    title: 'Gereksiz Hostinger Eklentilerini Temizleme Sırası',
    description: 'Temiz bir WordPress başlangıcı için izlenmesi gereken işlem sırası:',
    steps: [
      { id: 1, text: 'WP Admin > Eklentiler menüsünü açmak' },
      { id: 2, text: 'Hostinger Reach, Tools ve EC Onboarding\'i seçmek (LiteSpeed\'i seçme)' },
      { id: 3, text: 'Toplu İşlemler > Devre dışı bırak > Uygula demek' },
      { id: 4, text: 'Toplu İşlemler > Sil > Uygula diyerek kaldırmak' },
      { id: 5, text: 'LiteSpeed Cache\'i düzenleme boyunca pasif tutup site bitince açmak' },
    ]
  },
  {
    id: 'order-menu',
    shortTitle: 'Menüye Sayfa Ekleme',
    title: 'Yeni Sayfayı Gezinme Menüsüne Ekleme Sırası',
    description: 'Yeni oluşturulan bir sayfanın canlı sitedeki menüde görünmesi için adımlar:',
    steps: [
      { id: 1, text: 'Üst çubuktan Yeni > Sayfa açıp başlık girerek Yayınla demek' },
      { id: 2, text: 'WP Admin panelinden Görünüm > Menüler sekmesine gitmek' },
      { id: 3, text: 'Tümünü Görüntüle bölümünden yeni sayfayı seçmek' },
      { id: 4, text: '"Menüye Ekle" deyip sürükleyerek sırayı (gerekirse alt sayfa) ayarlamak' },
      { id: 5, text: '"Menüyü Kaydet" düğmesine tıklayıp işlemi tamamlamak' },
    ]
  }
];

/* ================= BİLGİ KARTLARI (FLASHCARDS) ================= */
window.FLASHCARDS = [
  // --- 20 Terimler Sözlüğü ---
  { id: 'f1', category: 'sozluk', front: 'Alan Adı (Domain)', back: 'Web sitesinin internet üzerindeki adresidir (örneğin .com uzantılı adresler). Kısa ve akılda kalıcı olması önerilir.' },
  { id: 'f2', category: 'sozluk', front: 'Alt Bilgi (Footer)', back: 'Web sitesinin tüm sayfalarının alt kısmında yer alan, telif hakkı (dinamik yıl parantezi), sosyal medya simgeleri ve iletişim detaylarını barındıran ortak alan.' },
  { id: 'f3', category: 'sozluk', front: 'Barındırma (Hosting)', back: 'Web sitesi dosyalarının depolandığı, sitenin 7/24 internette erişilebilir kalmasını sağlayan sunucu kiralama hizmeti.' },
  { id: 'f4', category: 'sozluk', front: 'Blocksy (Bloxy) Tema', back: 'Görsel üst ve alt bilgi oluşturucu sunan, gelişmiş renk ve font kontrolüne ve modern ücretsiz şablonlara sahip WordPress teması.' },
  { id: 'f5', category: 'sozluk', front: 'Cihaz Simgesi (Device Icon)', back: 'Elementor ayarlarında beliren ve yapılan özelleştirmenin sadece masaüstü, tablet veya mobil cihaza özel uygulanacağını belirten ikon.' },
  { id: 'f6', category: 'sozluk', front: 'Duyarlı (Responsive) Tasarım', back: 'Web sitesi düzeninin ve öğelerinin masaüstü, tablet ve mobil ekran boyutlarına otomatik olarak uyum sağlaması.' },
  { id: 'f7', category: 'sozluk', front: 'Elementor', back: 'WordPress sitelerinde kod yazmadan sürükle-bırak yöntemiyle görsel sayfa tasarımı yapmayı sağlayan sayfa oluşturucu eklenti.' },
  { id: 'f8', category: 'sozluk', front: 'Elementor Canvas', back: 'Üst bilgi (header) ve alt bilgi (footer) dahil tüm tema öğelerini gizleyen, tamamen boş sayfa düzeni seçeneği.' },
  { id: 'f9', category: 'sozluk', front: 'Elementor Tam Genişlik (Full Width)', back: 'Temanın üst ve alt bilgisini korurken sayfa gövdesini tam genişlikte düzenlemeye izin veren sayfa formatı.' },
  { id: 'f10', category: 'sozluk', front: 'Geçici Alan Adı (Temporary Domain)', back: 'Alan adı seçimiyle vakit kaybetmeden sitenin tasarımını tamamlamak için verilen geçici web adresi.' },
  { id: 'f11', category: 'sozluk', front: 'hPanel', back: 'Hostinger barındırma hizmetinde web sitelerini, alan adlarını ve kurumsal e-postaları yönetmek için kullanılan kontrol paneli.' },
  { id: 'f12', category: 'sozluk', front: 'İletişim Formu Widget\'ı', back: 'WPForms gibi eklentilerle oluşturulan formların Elementor sayfalarına sürüklenip yerleştirilmesini sağlayan araç.' },
  { id: 'f13', category: 'sozluk', front: 'Kapsayıcı (Container)', back: 'Elementor içerisinde metin, görsel ve düğme gibi öğeleri ya da başka kapsayıcıları barındıran temel yapı bloğu.' },
  { id: 'f14', category: 'sozluk', front: 'LiteSpeed Cache', back: 'Web sitesinin yükleme hızını artıran; ancak tasarım aşamasında eski veri gösterimini önlemek için geçici kapatılması önerilen önbellekleme eklentisi.' },
  { id: 'f15', category: 'sozluk', front: 'Özelleştirici (Customizer)', back: 'WordPress panelinde (Görünüm > Özelleştir) yer alan, üst bilgi, alt bilgi ve genel stil ayarlarının yapıldığı görsel alan.' },
  { id: 'f16', category: 'sozluk', front: 'Şablon (Template)', back: 'Bir tema üzerine inşa edilmiş, içe aktarılarak hızlıca düzenlenebilen hazır sayfa ve içerik seti.' },
  { id: 'f17', category: 'sozluk', front: 'Tema (Theme)', back: 'Web sitesinin genel tasarım sistemini, tipografisini, renk paletini, header/footer ve düzen mimarisini belirleyen ana yazılım katmanı.' },
  { id: 'f18', category: 'sozluk', front: 'WordPress.com', back: 'WordPress yazılımı üzerine kurulu barındırma planları satan, ucuz planları sınırlı kâr amacı güden şirket.' },
  { id: 'f19', category: 'sozluk', front: 'WordPress.org', back: 'İnternetteki sitelerin neredeyse yarısını oluşturan, tamamen ücretsiz ve açık kaynaklı WordPress yazılımının indirildiği platform.' },
  { id: 'f20', category: 'sozluk', front: 'WPForms', back: 'Kişisel e-posta adresini gizli tutarak web sitelerine sürükle-bırak mantığıyla iletişim formları eklemeyi sağlayan eklenti.' },

  // --- 10 Çalışma Rehberi Kısa Cevaplı Sınav Soruları (Birebir) ---
  { id: 'f21', category: 'sinav', front: 'Soru 1: WordPress.org ile WordPress.com arasındaki temel farklar nelerdir?', back: 'WordPress.org ücretsiz ve açık kaynaklı yazılımdır; uygun fiyatlı bir hostingde çalıştırıldığında maliyet tasarrufu ve tam kontrol sunar. WordPress.com ise aynı yazılımı barındırma planlarıyla satan kâr amacı güden bir şirkettir; ucuz planlarında özel tema ve eklenti yükleme kısıtlaması vardır.' },
  { id: 'f22', category: 'sinav', front: 'Soru 2: Hosting alırken kayıt süresinin en az 12 ay seçilmesinin avantajları nelerdir?', back: 'Pakete dahil ücretsiz alan adı (domain) hakkının kazanılmasını ve indirim kuponunun uygulanmasını sağlar. 1 aylık planlarda ücretsiz alan adı ve indirim kodu sunulmaz.' },
  { id: 'f23', category: 'sinav', front: 'Soru 3: Gereksiz eklentiler neden temizlenir ve LiteSpeed Cache\'e ne yapılır?', back: 'Hostinger Reach, Tools ve Easy Onboarding özel tasarım sürecine müdahale edebileceği için devre dışı bırakılıp silinmelidir. LiteSpeed Cache siteyi hızlandırdığı için silinmez; düzenleme sırasında eski önbellek göstermemesi için geçici kapatılıp iş bitince tekrar açılır.' },
  { id: 'f24', category: 'sinav', front: 'Soru 4: Tema ile şablon farkı nedir? Eğitimde hangileri seçilmiştir?', back: 'Tema genel tasarım sistemini (renkler, yazı tipleri, header/footer); şablon ise temanın üzerine inşa edilmiş hazır sayfa setlerini ifade eder. Kaynakta ücretsiz Blocksy (Bloxy) teması ve Elementor uyumlu ücretsiz "Personaj" (Persona) portfolyo şablonu seçilmiştir.' },
  { id: 'f25', category: 'sinav', front: 'Soru 5: Elementor\'da geri alma ve Yapı Paneli kısayolları nelerdir?', back: 'Geri alma (Undo): Windows Ctrl+Z, Mac Cmd+Z.\nYapı Paneli (Structure Panel): Windows Ctrl+I, Mac Cmd+I.' },
  { id: 'f26', category: 'sinav', front: 'Soru 6: Standart görsel ile arka plan görseli farkı nasıl anlaşılır ve nereden değiştirilir?', back: 'Görsele tıklandığında tek öğe yerine tüm bölüm seçiliyorsa o bir arka plan görselidir. Yapı Paneli\'nden kapsayıcı seçildikten sonra sol kenar çubuğundaki Stil (Style) sekmesinden değiştirilir.' },
  { id: 'f27', category: 'sinav', front: 'Soru 7: Elementor\'da cihaz simgesi (telefon ikonu) bulunup bulunmaması ne anlama gelir?', back: 'Cihaz simgesi varsa değişiklik yalnızca seçili cihaz (ör. mobil) düzeni için geçerlidir. Cihaz simgesi yoksa veya metin içeriği değiştiriliyorsa geneldir (global), tüm cihazlarda aynı anda güncellenir.' },
  { id: 'f28', category: 'sinav', front: 'Soru 8: İletişim formunun amacı nedir ve WPForms açılır menüsü ne işe yarar?', back: 'İletişim formu, kişisel e-posta adresini herkese açık paylaşmadan mesaj almayı sağlar ve e-posta adresini gizli tutar. WPForms açılır menü (dropdown) alanı listeden yalnızca tek bir seçenek belirleme imkânı tanır.' },
  { id: 'f29', category: 'sinav', front: 'Soru 9: Yeni eklenen sayfanın gezinme menüsünde görünmesi için ne yapılır?', back: 'Sayfa yayınlandıktan sonra WP Admin > Görünüm > Menüler > Tümünü Görüntüle bölümünden sayfa seçilir, "Menüye Ekle" tıklanır, sıralama (sağa kaydırarak alt sayfa) ayarlanır ve "Menüyü Kaydet" düğmesine basılır.' },
  { id: 'f30', category: 'sinav', front: 'Soru 10: Alan adının askıya alınmasını önleyen kritik işlem ve DNS yayılma süresi nedir?', back: 'Gelen kutusundaki "verify your email address to use your domain" e-postasındaki "verify email" düğmesine tıklanmalıdır. DNS yayılması (propagation) 48 saate kadar sürebilir.' },

  // --- 6 Kısayollar, Rakamlar & Kritik Detaylar ---
  { id: 'f31', category: 'kisayol', front: 'Ctrl+Z / Cmd+Z ve Ctrl+I / Cmd+I', back: 'Ctrl+Z / Cmd+Z → Elementor\'da son işlemi Geri Al (Undo)\nCtrl+I / Cmd+I → Yapı Paneli (Structure Panel)' },
  { id: 'f32', category: 'kisayol', front: '12 ay · 30 gün · 48 saat', back: '12 ay → Ücretsiz domain ve indirim kuponu için min. süre\n30 gün → Hostinger para iade garantisi\n48 saat → Maks. DNS yayılma (propagation) süresi' },
  { id: 'f33', category: 'kisayol', front: 'Premium vs Unlimited Plan', back: 'Premium: 3 web sitesi + ilk yıl 1 ücretsiz domain + e-posta.\nUnlimited: Sınırsız web sitesi + günlük yedekleme ekler.' },
  { id: 'f34', category: 'kisayol', front: 'site_admin_email & /wp-admin', back: 'site_admin_email → WPForms bildirimlerinin varsayılan hedef adresi.\n/wp-admin → WordPress yönetim paneline URL üzerinden giriş eki.' },
  { id: 'f35', category: 'kisayol', front: 'Pembe Çubuk & Gri Öğe', back: 'Pembe çubuk → Elementor\'da sürüklenen öğenin bırakılacağı yer.\nGri öğe → Mobilde gizlenen öğenin editördeki görünümü (canlıda gizlidir).' },
  { id: 'f36', category: 'kisayol', front: 'Kode & verify email', back: 'Kode → 48 saat sonunda domain hâlâ çalışmazsa başvurulan Hostinger AI sohbeti.\nverify email → Domain askıya alınmasın diye tıklanması şart e-posta bağlantısı.' },
];

/* ================= 5 SENTEZ VE DENEME SORUSU ================= */
window.SYNTHESIS_QUESTIONS = [
  {
    q: 'WordPress.org yazılımı ile üçüncü taraf bir barındırma (hosting) sağlayıcısını entegre ederek web sitesi oluşturmanın, kapalı devre yapay zeka site oluşturucularına kıyasla esneklik, maliyet ve tasarım kontrolü açısından sunduğu avantajları değerlendiriniz.',
    points: [
      'WordPress.org ücretsiz ve açık kaynaklıdır; uygun fiyatlı hosting (~3 $/ay) ile maliyet düşer.',
      'Hostinger AI site oluşturucusu header, menü ve footer\'ı kendi temasına kilitleyip tema değişiminde bozulmaya yol açar.',
      'Sıfırdan kurulum + Blocksy + Elementor tam tasarım kontrolü ve sınırsız genişletilebilirlik sunar.'
    ]
  },
  {
    q: 'Web sitesi tasarımında "tema" ve "sayfa oluşturucu eklenti" (Elementor) arasındaki görev paylaşımını inceleyerek; üst bilgi, alt bilgi ve sayfa içi içerik mimarisinin nasıl şekillendiğini analiz ediniz.',
    points: [
      'Tema (Blocksy): Genel tasarım sistemi, yazı tipleri, renkler, header ve footer (Görünüm > Özelleştir).',
      'Şablon (Personaj): Tema üzerinde kurulup içe aktarılabilen hazır sayfa setleri.',
      'Elementor: Sayfa içi kapsayıcılar (containers), başlık/metin/düğme/görseller, Canvas vs Tam Genişlik kontrolü.'
    ]
  },
  {
    q: 'Mobil cihazlardan gelen web trafiğinin önemi göz önüne alındığında, Elementor üzerindeki cihaz odaklı (responsive) ayarlar ile genel (global) ayarlar arasındaki mantıksal farkları ve bu süreçte uygulanan gizleme/düzenleme stratejilerini tartışınız.',
    points: [
      'Ziyaretçilerin yaklaşık yarısı mobilden gelir.',
      'Cihaz simgeli ayarlar (hizalama, font boyutu) sadece seçili ekranı etkiler.',
      'Simgesiz ayarlar ve metin içeriği globaldir; her cihazda aynı anda değişir.',
      'Gelişmiş > Duyarlı ile gizleme (editörde gri, canlıda gizli) ve Chrome Geliştirici Araçları ile test.'
    ]
  },
  {
    q: 'Bir işletme web sitesinde kullanıcı deneyimini ve güvenliğini artırmak adına iletişim formu yapılandırması, alan adı doğrulama süreçleri ve kurumsal e-posta kullanımının oynadığı kritik rolü detaylandırınız.',
    points: [
      'WPForms kişisel e-postayı gizli tutar; açılır menü tek seçim sunar; test sonrası spam klasörü kontrol edilir.',
      'Doğru alan adı sahibi bilgileri, gerekirse 6 haneli telefon doğrulaması ve "verify email" tıklaması askıya alınmayı önler.',
      'hPanel > E-postalar üzerinden açılan kurumsal adres (hello@...) profesyonel marka güveni sağlar.'
    ]
  },
  {
    q: 'Bir web sitesinin yayın öncesi aşamasında kullanılan geçici alan adı (temporary domain) stratejisinin ve site tamamlandıktan sonra yapılan alan adı bağlama ile DNS yayılma (propagation) adımlarının teknik operasyonel sürecini açıklayınız.',
    points: [
      'Geçici alan adı, isim seçimi sürecinin site inşasını geciktirmesini önler.',
      'Site tamamlanınca hPanel > Web siteleri > Mevcut alan adı geçicidir > Alan adını bağla adımı izlenir.',
      'E-posta doğrulaması sonrası durum "pending" kalabilir; DNS yayılması 48 saate kadar sürer, çözülmezse Kode AI destek devreye girer.'
    ]
  }
];
