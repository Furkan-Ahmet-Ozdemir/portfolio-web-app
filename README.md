# Furkan Ahmet Özdemir — Portfolyo Web Uygulaması

Furkan Ahmet Özdemir'in (Software Engineer – Backend Developer) portfolyosu. [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio) projesinin tasarımı, düzeni ve animasyonları korunarak **tamamen statik** bir React + TypeScript uygulamasına dönüştürülmüştür. GitHub Pages üzerinde (özel alan adıyla veya `kullanici.github.io/depo-adi` alt yoluyla) çalışacak şekilde yapılandırılmıştır.

İçerikler İngilizce CV'den alınmıştır: deneyimler, eğitim, sertifikalar, yetenekler, iletişim bilgileri ve gerçek GitHub projeleri (`stream-platform`, `go-book-store`, `Laravel-Rent-A-Car`, `Spring-vet`). Site içeriği İngilizce, dokümantasyon Türkçedir.

---

## Neler Değişti?

Orijinal projedeki sunucu tarafı ve ücretli/üçüncü taraf bağımlılıklar kaldırıldı, içerik ve bazı bölümler portfolyo sahibine uyarlandı:

- **Kaldırıldı:** Supabase ziyaretçi sayacı ve veritabanı bağlantısı, parmak izi (fingerprint) takibi, Vercel Serverless Functions (`api/`), `vercel.json`, Umami analitik betiği, ilgili ortam değişkenleri ve kullanılmayan bağımlılıklar.
- **Kaldırıldı:** Ziyaretçi sayacı bileşeni ve `skeleton`, `rim-button`, `mode-toggle`, `separator`, `avatar` gibi kullanılmayan dosyalar.
- **Kaldırıldı / Değiştirildi:** Orijinal yazarın Açık Kaynak katkıları, blog yazıları, müzik çalar ve parçası, "Stargazer" tanıtım balonu, alıntıları, avatarları, proje görselleri ve sosyal medya bağlantıları kaldırıldı.
- **Yeni bölümler:** Açık Kaynak → **Experience** (dikey zaman çizelgesi + `/experience`, `/experience/:slug`), Bloglar → **Education & Certifications** (`/certifications`). Proje tanıtım balonu (`ProjectPromo`) gerçek bir projeyi öne çıkarır.
- **Korundu:** Hero, Teknolojiler, Projeler + detay sayfaları, GitHub Aktivitesi, Alıntılar (`QuoteSection`), İletişim, karanlık/aydınlık/sistem tema desteği, animasyonlar, yönlendirme ve mobil uyumlu düzen.
- **Yeni:** GitHub verileri ziyaretçi isteklerinde GitHub API'lerine gitmek yerine, GitHub Actions ile 3 saatte bir güncellenen statik `public/data/github.json` dosyasından okunur.

---

## Teknoloji Yığını

- **Çatı & Derleme:** React 19, Vite 8, TypeScript
- **Stil & Arayüz:** Tailwind CSS v4, Radix UI, class-variance-authority
- **Animasyon:** `motion/react`, `framer-motion`, Lenis (yumuşak kaydırma)
- **Yönlendirme:** React Router 7
- **Tema:** `next-themes` (sistem / açık / koyu)
- **Veri:** Statik GitHub JSON (`public/data/github.json`) + tarayıcıda 3 saatlik önbellek
- **Paket Yöneticisi:** npm (Node.js >= 22.12)
- **Dağıtım:** GitHub Actions + GitHub Pages

---

## Rotalar

- `/` — Ana sayfa (Hero, Teknolojiler, Projeler, Experience, Education & Certifications, GitHub Aktivitesi, Alıntı)
- `/projects` — Tüm projeler
- `/projects/:slug` — Proje detayı
- `/experience` — Tüm deneyimler
- `/experience/:slug` — Deneyim detayı
- `/certifications` — Eğitim, sertifikalar ve diller
- `/contact` — İletişim ve sosyal bağlantılar

Tüm rotalar doğrudan açıldığında/yenilendiğinde çalışır: derleme sonrası `dist/404.html` oluşturulur ve GitHub Pages bilinmeyen yollar için bu SPA kabuğunu sunar.

---

## GitHub Verisi Nasıl Çalışır?

1. `.github/workflows/deploy.yml` her 3 saatte bir (`0 */3 * * *`), `main` dalına yapılan her push'ta ve manuel olarak (`workflow_dispatch`) çalışır.
2. Zamanlanmış veya manuel çalışmada `node scripts/fetch-github.mjs` çalışır:
   - Katkı takvimi: `https://github-contributions-api.jogruber.de/v4/<kullanici>?y=last`
   - Depolar: `https://api.github.com/users/<kullanici>/repos?type=owner&sort=pushed&per_page=100`
   - Kimlik doğrulama (token/secret) gerektirmez; herkese açık uç noktalar kullanılır.
   - Kaynaklardan biri başarısız olursa önceki `github.json` içindeki değerler korunur.
   - İçerik değişmediyse dosyaya dokunulmaz; `generatedAt` gereksiz commit oluşturmayacak şekilde sadece içerik değiştiğinde yenilenir.
   - Değişiklik varsa iş akışı `public/data/github.json` dosyasını commit'ler (varsayılan `GITHUB_TOKEN` ile yapılan bu push yeni bir iş akışı tetiklemez; derleme ve dağıtım aynı çalışmada devam eder).
3. Tarayıcı tarafı (`src/lib/githubData.ts`):
   - `data/github.json` dosyasını `BASE_URL` ile uyumlu şekilde okur; ziyaret başına GitHub API çağrısı yapılmaz.
   - Veriyi `localStorage` + bellek önbelleğinde **3 saat** boyunca paylaşır; süre dolmadan yeni istek atılmaz.
   - Yükleme sırasında yer tutucu/animasyon gösterilir; istek başarısız olursa son başarılı önbellek verisi gösterilmeye devam eder.

Yerel olarak veriyi yenilemek için:

```bash
npm run fetch:github
# veya belirli bir kullanıcı için:
node scripts/fetch-github.mjs --username Furkan-Ahmet-Ozdemir
```

Kullanıcı adı çözümleme sırası: `--username` → `GITHUB_USERNAME` ortam değişkeni → mevcut `github.json` içindeki `username`. İş akışında `vars.GITHUB_USERNAME` tanımlı değilse depo sahibi (`github.repository_owner`) kullanılır.

---

## Yerel Geliştirme

### Ön Koşullar

- [Node.js](https://nodejs.org) 22.12 veya üzeri (npm ile birlikte gelir)

### Kurulum

```bash
npm install
npm run dev       # http://localhost:5173
```

Diğer komutlar:

```bash
npm run build         # tsc -b && vite build → dist/
npm run preview       # dist/ önizlemesi
npm run lint          # ESLint
npm run fetch:github  # GitHub verisini güncelle
```

Ortam değişkeni zorunlu değildir. İsteğe bağlı olarak `.env` veya `.env.local` dosyasında şunları tanımlayabilirsiniz:

```env
# Alt yol öneki (varsayılan: derlemede CNAME yoksa /<depo-adi>, varsa /)
VITE_BASE_PATH=/portfolio-web-app
# Kanonik/OG/sitemap adresi (varsayılan: CNAME'den veya GitHub deposundan türetilir)
VITE_SITE_URL=https://ornek.com
# fetch:github için kullanıcı adı
GITHUB_USERNAME=Furkan-Ahmet-Ozdemir
```

---

## GitHub Pages'e Dağıtım

1. Depoyu GitHub'a push edin (`main` dalı).
2. Depo ayarlarında **Settings → Pages → Build and deployment → Source** olarak **GitHub Actions** seçin.
3. `main` dalına yapılan her push, zamanlanmış görev ve manuel tetikleme `.github/workflows/deploy.yml` iş akışını çalıştırır; site `https://<kullanici>.github.io/<depo-adi>/` adresinde yayınlanır.

İş akışı izinleri: `contents: write` (veri commit'i için), `pages: write`, `id-token: write` (Pages dağıtımı için). Ayarlarda **Read and write permissions** ayrıca açmanız gerekmez; izinler iş akışı dosyasında tanımlıdır.

### Özel Alan Adı (Custom Domain)

1. Alan adınızı `public/CNAME` dosyasına tek satır olarak yazın (örn. `ornek.com` veya `www.ornek.com`).
2. DNS kayıtlarınızı GitHub Pages'e yönlendirin (apex alan adı için `A` kayıtları: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` için `CNAME` → `<kullanici>.github.io`).
3. Depo **Settings → Pages** bölümünde alan adını girin ve **Enforce HTTPS** seçeneğini etkinleştirin.

`public/CNAME` bulunduğunda `vite.config.ts` taban yolu otomatik olarak `/` yapar, kanonik adres ve `sitemap.xml`/`robots.txt` için site adresini `https://<CNAME>` olarak türetir. Alt yol yerine özel alan adı kullanıldığında `VITE_BASE_PATH` / `VITE_SITE_URL` ayarlamanız gerekmez. `VITE_BASE_PATH` veya `VITE_SITE_URL` tanımlıysa CNAME'den türetilen değerlerin yerine geçer.

Yerel derlemede alt yol davranışını test etmek için:

```powershell
$env:GITHUB_REPOSITORY = "Furkan-Ahmet-Ozdemir/portfolio-web-app"; npm run build
```

---

## Proje Yapısı

```
.
├── .github/workflows/deploy.yml # 3 saatlik veri yenileme + derleme + Pages dağıtımı
├── public/
│   ├── CNAME                    # (İsteğe bağlı) özel alan adı
│   ├── data/github.json         # Üretilen statik GitHub verisi (otomatik commit edilir)
│   ├── Furkan-Ahmet-Ozdemir-CV.pdf # Hero'daki "Resume" bağlantısı
│   ├── images/                  # avatar.jpg, og-image.png
│   ├── projects/                # Proje kapak görselleri
│   ├── social/                  # Sosyal medya ikonları
│   ├── tech/                    # Teknoloji ikonları
│   └── favicon.svg
├── scripts/
│   └── fetch-github.mjs         # Statik GitHub verisi toplayıcı (token gerektirmez)
├── src/
│   ├── components/
│   │   ├── ui/                  # Radix + CVA tabanlı temel bileşenler
│   │   ├── helpers/             # FadeIn, TechIcon, SocialIcon, ScrollToTop, SmoothScroll, SkillRow, CompanyMark, ...
│   │   └── *.tsx                # Hero, Navbar, Stats, GitHubStars, Footer, Projeler, Experience, Sertifikalar, ...
│   ├── data/                    # Portfolyo içeriği (projects, experience, credentials, tech, socials, quote, site)
│   ├── hooks/useGitHubActivity.ts
│   ├── lib/
│   │   ├── asset.ts             # BASE_URL uyumlu varlık yolu çözücü
│   │   ├── githubData.ts        # Statik JSON okuyucu, 3 saatlik önbellek, eski veriye düşüş
│   │   ├── motionVariants.ts
│   │   └── utils.ts
│   ├── pages/                   # Rota sayfaları (Projects, ProjectDetail, Experience, ExperienceDetail, Credentials, Contact, NotFound)
│   ├── providers/theme-provider.tsx
│   ├── App.tsx
│   ├── main.tsx                 # BrowserRouter (basename = BASE_URL) ve rotalar
│   └── index.css                # Tema değişkenleri, animasyonlar, tipografi
├── vite.config.ts               # base, site URL, robots/sitemap, 404.html kopyalama
├── index.html                   # Meta etiketleri (%SITE_URL%, %BASE_URL%)
├── rules.md                     # Tasarım/mimari kuralları (orijinal şablondan)
├── LICENSE                      # Apache-2.0 (bu depo)
└── LICENSE-MIT                  # Orijinal projenin MIT lisansı
```

---

## İçerik Özelleştirme

| Ne? | Nerede? |
| --- | --- |
| İsim, biyografi, avatar, etiketler, sosyal ikonlar | `src/components/Hero.tsx`, `src/data/socials.ts` |
| Site geneli bilgiler (isim, kullanıcı adı, e-posta, telefon, konum, CV yolu) | `src/data/site.ts` |
| Navbar kullanıcı adı (`@furkanahmetozdemir`) ve footer ismi | `src/components/Navbar.tsx`, `src/components/Footer.tsx` |
| Sayfa başlığı, açıklama, anahtar kelimeler, OG/Twitter etiketleri | `index.html` |
| Projeler ve görselleri | `src/data/projects.ts`, `public/projects/` |
| İş deneyimleri | `src/data/experience.ts` |
| Eğitim, sertifikalar ve diller | `src/data/credentials.ts`, `src/components/CredentialsGroups.tsx` |
| Teknolojiler ve ikonları | `src/data/tech.ts`, `public/tech/` |
| Alıntılar | `src/data/quote.ts`, `src/components/QuoteSection.tsx` |
| GitHub kullanıcısı (veri) | `GITHUB_USERNAME` depo değişkeni veya `node scripts/fetch-github.mjs --username <kullanici>` |
| Yıldız sayısı gösterilen depo | `src/data/site.ts` (`githubRepo`) |
| Proje tanıtım balonu | `src/components/ProjectPromo.tsx` |
| CV dosyası | `public/Furkan-Ahmet-Ozdemir-CV.pdf`, `src/data/site.ts` (`resume`) |
| Özel alan adı | `public/CNAME` |

Notlar:

- `src/data/*.ts` içindeki görsel yolları `/projects/...`, `/tech/...` gibi kök-göreli yazılabilir; `TechIcon`, `SocialIcon`, `ProjectCard`, `ProjectDetail`, `ExperienceDetail`, `ProjectPromo` ve diğer bileşenler bunları `assetUrl()` (`src/lib/asset.ts`) ile `BASE_URL` ön ekiyle çözer. Yeni bir bileşende statik dosya kullanırken `assetUrl()` kullanın; `next-themes` vb. tarafından üretilen dış URL'ler için gerekmez.
- Rota bağlantıları için `<a href="/...">` yerine React Router'ın `<Link to="/...">` bileşenini kullanın; aksi hâlde alt yol dağıtımında bağlantılar bozulur.
- `public/CNAME` ekledikten sonra `index.html` içindeki `%SITE_URL%` ve `%BASE_URL%` yer tutucuları derlemede otomatik doldurulur.

---

## Lisans ve Atıf

Bu proje [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio) deposundan türetilmiştir. Orijinal proje **MIT** lisansı altındadır; telif bildirimi `LICENSE-MIT` dosyasında korunmuştur. Bu depodaki özgün değişiklikler **Apache-2.0** (`LICENSE`) altında sunulur.
