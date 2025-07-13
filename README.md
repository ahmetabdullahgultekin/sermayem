# 💼 Sermayem — Doktorlar İçin Döner Sermaye Hesaplama Uygulaması

**Sermayem**, Türkiye'deki hastanelerde görev yapan doktorların döner sermaye gelirlerini adil, şeffaf ve detaylı
şekilde takip edebilmeleri için geliştirilmiş modern, bulut tabanlı ve platformlar arası çalışan bir uygulamadır.

---

## 🧭 İçindekiler

- [🎯 Proje Amacı](#🎯-proje-amacı)
- [🚀 Özellikler](#🚀-özellikler)
- [📐 Teknolojiler](#📐-teknolojiler)
- [🧱 Proje Mimarisi](#🧱-proje-mimarisi)
- [⚙️ Kurulum](#️-kurulum)
- [📁 Klasör Yapısı](#📁-klasör-yapısı)
- [📌 Enumlar & Tip Tanımları](#📌-enumlar--tip-tanımları)
- [📷 Ekran Görüntüleri](#📷-ekran-görüntüleri)
- [📦 Gelecek Planları](#📦-gelecek-planları)

---

## 🎯 Proje Amacı

Sağlık çalışanlarının:

- Günlük, aylık ve yıllık döner sermaye kazançlarını takip edebilmeleri,
- Vardiya bazlı adil dağılım yapabilmeleri,
- Başhekim onaylı grup sistemleri ile organize çalışabilmeleri,
- Kesintilerin (vergi, sigorta) sistematik uygulanabilmesi,

amaçlarıyla geliştirilmiştir.

---

## 🚀 Özellikler

- 🔐 Firebase Auth ile güvenli giriş/kayıt
- 🏥 Şehir–İlçe–Hastane seçimi ve JSON veri import desteği
- 🧑‍⚕️ Unvan ve bölüm (branş) bazlı profil oluşturma
- 🧩 Grup sistemi: Doktorlar grup oluşturur veya katılır
- 👨‍⚕️ Başhekim onay mekanizması ve grup ayarları
- 🕒 Shift yönetimi: Saat aralıkları, tek/çift kişilik vardiyalar
- 💸 Günlük hesaplama → Aylık → Yıllık kazanç
- 📉 Kesintiler: Yüzdelik veya sabit, günlük/aylık/yıllık bazlı
- 📊 İstatistik ekranı (grafik ve analiz)
- 📎 PDF dışa aktarım
- 📆 Takvim görünümü
- 🔔 Bildirim ve sistem mesajları
- 📱 PWA desteği – mobil uyumlu web uygulaması
- 🌍 Global dil desteği (kod İngilizce, UI Türkçe)

---

## 📐 Teknolojiler

| Katman       | Teknoloji                               |
|--------------|-----------------------------------------|
| Frontend     | React + Vite + TypeScript               |
| UI Kütüphane | Material UI (MUI)                       |
| Auth         | Firebase Authentication                 |
| Veritabanı   | Firebase Firestore (NoSQL)              |
| Storage      | Firebase Storage (profil, PDF vs.)      |
| Hosting      | Hostinger                               |
| Backend      | Firebase Functions (isteğe bağlı)       |
| Bildirim     | Firebase Cloud Messaging (isteğe bağlı) |
| PWA          | Web Manifest + Service Worker           |

---

## 🧱 Proje Mimarisi

```

src/
├── components/         # UI bileşenleri
│   └── common/         # Tekrar kullanılan component'lar (Button, Dialog vs.)
├── pages/              # Sayfa bileşenleri (LoginPage, ProfilePage vs.)
├── layouts/            # Navbar, Sidebar, AuthLayout
├── router/             # Tüm route'lar (React Router v6)
├── types/              # Tüm enum, interface, model tanımları
├── services/           # Firebase API'leri (auth, firestore)
├── utils/              # Yardımcı fonksiyonlar
├── assets/             # Logo, simgeler vs.
├── App.tsx             # RouterProvider
└── main.tsx            # Giriş noktası

````

---

## ⚙️ Kurulum

### 1. Klonla

```bash
git clone https://github.com/kullanici-adiniz/sermayem.git
cd sermayem
````

### 2. Paketleri yükle

```bash
npm install
```

### 3. Firebase yapılandırmasını ekle

`src/firebase.ts` dosyasını oluştur ve yapılandırmanı buraya ekle:

```ts
import {initializeApp} from "firebase/app";
import {getFirestore} from "firebase/firestore";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
    apiKey: "...",
    authDomain: "...",
    projectId: "...",
    ...
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
```

### 4. Başlat

```bash
npm run dev
```

---

## 📁 Klasör Yapısı (Detaylı)

* `pages/` → Her sayfa bileşeni (LoginPage, ShiftSelectionPage vs.)
* `layouts/` → Layout bileşenleri (MainLayout, AuthLayout)
* `router/routes.tsx` → Tüm yönlendirme tanımı
* `types/enums.ts` → `UserRole`, `DeductionType`, `ShiftType` vs.
* `services/firestoreService.ts` → `createUser()`, `getGroupSettings()` vs.

---

## 📌 Enumlar & Tip Tanımları (Örnek)

```ts
export enum UserRole {
  DOCTOR = "DOCTOR",
  HEAD_DOCTOR = "HEAD_DOCTOR",
  ADMIN = "ADMIN",
}

export enum DeductionType {
  PERCENTAGE = "PERCENTAGE",
  FIXED_AMOUNT = "FIXED_AMOUNT",
}

export interface User {
  fullName: string;
  email: string;
  role: UserRole;
  groupId: number;
  verified: boolean;
}
```

---

## 📷 Ekran Görüntüleri

| Giriş Ekranı                    | Profil Ekranı                     | Shift Seçimi                    | Aylık Rapor                       |
|---------------------------------|-----------------------------------|---------------------------------|-----------------------------------|
| ![](./assets/screens/login.png) | ![](./assets/screens/profile.png) | ![](./assets/screens/shift.png) | ![](./assets/screens/monthly.png) |

---

## 📦 Gelecek Planları

* [ ] Çoklu dil desteği (İngilizce/Türkçe)
* [ ] Admin paneli (global kesinti tanımı, istatistikler)
* [ ] Doktorlar arası mesajlaşma
* [ ] E-posta ve mobil bildirim sistemi
* [ ] iOS ve Android için ayrı uygulama (Kotlin Multiplatform)
* [ ] Pro ücretli sürüm (ekstra raporlar, sınırsız PDF vs.)

---

## 🤝 Katkıda Bulun

Pull request'ler, hata bildirimleri ve öneriler her zaman memnuniyetle karşılanır!

---