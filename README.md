# E-Mentor — Zamonaviy Ta'lim Veb-Platformasi (2-Amaliy Ish)

Ushbu loyiha berilgan Figma dizayni asosida to'liq moslashuvchan (responsive), interaktiv va yuqori estetikaga ega bo'lgan **E-Mentor** online ta'lim platformasi uchun ishlab chiqilgan.

🔗 **Figma Dizayni:** [Untitled – Figma (1BW94014tvF0QFHonqSgrz)](https://www.figma.com/design/1BW94014tvF0QFHonqSgrz/Untitled)  
📂 **Amaliy topshiriq:** 2-amaliy ish

---

## 🌟 Asosiy Sahifalar va Funksionallik

Loyiha 4 ta asosiy mustaqil sahifadan va boy komponentlar to'plamidan iborat:

### 1. Bosh Sahifa (`index.html`)
- **Sticky Glassmorphism Header:** `backdrop-filter: blur(14px)` bilan tayyorlangan navigatsiya paneli, brend logotipi, yo'nalishlar, qidiruv, ijtimoiy tarmoqlar (Telegram, VK, YouTube) va harakatga undovchi (CTA) tugma.
- **Hero Banner & Flash-Sale Timer:** Katta tipografika, gradient sarlavha, 40% chegirma aksiyasi uchun har soniyada hisoblab boruvchi interaktiv **07:40:00 taymer**, 3D student fotosurati va suzib turuvchi (floating) yutuqlar vidjetlari (`⭐ 4.9 Reyting`, `🎓 Davlat diplomi`).
- **Statistika Ko'rsatkichlari:** `120+` kurslar, `15 000+` talaba, `94%` ish bilan ta'minlanish, `45+` top-kompaniyalar mentori.
- **Yo'nalishlar (Categories):** Motion Design, UX/UI, Grafika, Frontend, Data Science, Marketing kategoriyalari.
- **Interaktiv Filtrli Kurslar Kartalari:** Yo'nalishlar bo'yicha darhol filtrlanuvchi kartalar to'plami (yulduzchalar reytingi, narx, muddat, o'qituvchi, "Batafsil" va "Yozilish" tugmalari).
- **Ta'lim Formati ("Как проходит обучение"):** 4 bosqichli vizual qadamlar ro'yxati va ta'lim jarayoni surati.
- **Top Mentorlar & O'qituvchilar:** Sila Sveta, Yandex, Ozon, VK mutaxassislari profillari va tajribasi.
- **Talabalar Sharhlari (Reviews):** Bitiruvchilarning fotosuratlari, kompaniyasi va haqiqiy ijobiy fikrlari.
- **Interaktiv FAQ Akkordeon:** Eng ko'p beriladigan 5 ta savol-javob, silliq ochilib-yopiluvchi animatsiya bilan.
- **Ariza Qoldirish Bloki (Lead Form):** 40% chegirma olish uchun kiritish maydonchalari va real vaqtda tekshiruv (validation).
- **To'liq Footer:** Xarita, yo'nalishlar ro'yxati, aloqa ma'lumotlari, davlat litsenziyasi va mualliflik huquqlari.

### 2. Kurs Ichki Sahifasi (`course.html` — Motion Design)
- **Breadcrumbs:** `Главная / Курсы / Motion-дизайн` yo'naltiruvchi zanjir.
- **Kurs Hero:** Sarlavha, 8 oylik muddat, 24 ta modul, 7 ta portfolio ishi, narx va oylik to'lov hisoblagichi.
- **O'rganiladigan Dasturlar Staki:** Adobe After Effects, Cinema 4D, Blender, Premiere Pro, Photoshop, Figma kartalari.
- **To'liq O'quv Dasturi (Syllabus Accordion):** 01 dan 08 gacha bo'lgan barcha modullarning batafsil darsliklari, amaliy topshiriqlari va yakuniy Showreel himoyasi.
- **Tariflar Taqdimoti (Tariff Plans):** "Базовый", "Оптимальный" (tavsiya etilgan) va "VIP с наставником" paketlari.
- **Sticky Enrollment Bar:** Sahifani pastga aylantirganda ekranning pastki qismida silliq paydo bo'ladigan qulay yozilish paneli.

### 3. Kurslar Katalogi (`courses.html`)
- **Jonli Qidiruv (Live Search):** Kurs nomi yoki kalit so'z (masalan, *Motion, Figma, Python, 3D*) bo'yicha bir zumda filtrlovchi qidiruv tizimi.
- **Kategoriya Chiptalari (Filter Pills):** Motion, UX/UI, Grafika, Dasturlash, Data Science, Marketing bo'yicha ajratish.
- **Natijalar Hisoblagichi & Bo'sh Holat (Empty State):** Qidiruv natijasiga qarab "Topildi: X ta kurs" dinamik ko'rsatkichi.

### 4. Platforma Haqida (`about.html`)
- **Missiya va Tarix:** E-Mentor asos solinishi va ta'lim falsafasi.
- **Hamkor Kompaniyalar:** Yandex, VK, Sila Sveta, Ozon, Sber, Tinkoff.
- **Qayta Aloqa Formasi (Feedback Form):** Savollar va takliflar uchun aloqa formasi.

---

## 🎨 Qo'shimcha UX/UI Imkoniyatlari

1. **Light / Dark Theme (Tun va Kun Rejimi):**
   - Headerdagi tugma orqali yorug' va qorong'i mavzular o'rtasida bir zumda almashish.
   - Foydalanuvchi tanlovi `localStorage` da saqlanadi.
2. **Universal Modal Oynalar:**
   - Har bir kurs uchun "Записаться" bosilganda ochiluvchi modal dialog.
   - Escape tugmasi yoki fon bosilganda yopilish imkoniyati.
3. **Toast Xabarnomalar Tizimi:**
   - Shakl yuborilganda yoki tema o'zgartirilganda ekranning pastki o'ng burchagida chiroyli bildirishnoma (Toast) ko'rsatiladi.
4. **Back to Top:**
   - Sahifa pastga aylantirilganda paydo bo'ladigan tepaga qaytish tugmasi.
5. **100% Moslashuvchanlik (Responsive):**
   - Mobil (320px – 480px)
   - Planshet (768px – 1024px)
   - Laptop & Desktop (1200px – 1920px+)

---

## 📁 Loyiha Tuzilishi

```
2-amaliy/
├── assets/
│   ├── css/
│   │   ├── style.css       # Asosiy dizayn tizimi, tokenlar, light/dark mavzu
│   │   ├── course.css      # Kurs sahifasi: dastur akkordeoni, tariflar, sticky panel
│   │   └── catalog.css     # Katalog qidiruvi, filtrlar, natijalar
│   ├── js/
│   │   └── main.js         # Mavzu almashtirish, taymer, qidiruv, modal, toast
│   └── images/             # Haqiqiy sifatli fotosuratlar va grafik aktivlar
│       ├── hero_student_smile.jpg
│       ├── hero_student_hat.jpg
│       ├── format_learning.jpg
│       ├── students_team.jpg
│       ├── discount_woman.jpg
│       ├── join_laptop.jpg
│       ├── teacher1.jpg ... teacher6.jpg
├── index.html              # Bosh sahifa (Main Landing)
├── course.html             # Motion-дизайн kursining ichki sahifasi
├── courses.html            # Barcha kurslar katalogi va jonli qidiruv
├── about.html              # Platforma haqida va aloqa sahifasi
└── README.md               # Loyiha hujjatlari
```

---

## 🚀 Loyihani Ishga Tushirish

Loyihani ko'rish uchun `index.html` faylini istalgan brauzerda ochish kifoya, yoki lokal server orqali ishga tushirish mumkin:

```bash
# Python orqali:
python -m http.server 8000

# Yoki Node.js serve orqali:
npx serve .
```

Brauzerda: `http://localhost:8000` manziliga kiring.
