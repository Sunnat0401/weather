# Ob-havo Prognozi Ilovasi 🌤️

React yordamida yaratilgan zamonaviy, moslashuvchan ob-havo ilovasi. OpenWeatherMap API orqali joriy ob-havo ma'lumotlari va 7 kunlik prognozni taqdim etadi.

## Xususiyatlar

- **Joriy Ob-havo**: Istalgan shahar yoki joriy joylashuvingiz uchun real vaqt ob-havo ma'lumotlari
- **7 Kunlik Prognoz**: Batafsil ma'lumotlar bilan kengaytirilgan ob-havo prognozi
- **Joylashuvni Aniqlash**: Geografik joylashuvingizga asoslangan avtomatik ob-havo ma'lumotlari
- **Shahar Qidirish**: Dunyo bo'ylab istalgan shaharda ob-havoni qidirish
- **Mavzu O'zgartirish**: Yorug' va qorong'u rejimlar o'rtasida almashish
- **Moslashuvchan Dizayn**: Ish stoli va mobil qurilmalar uchun optimallashtirilgan
- **Sozlamalar**: Asosiy shahar, harorat birliklari va mavzu afzalliklarini sozlash
- **Mahalliy Saqlash**: Doimiy sozlamalar va afzalliklar
- **Foydalanish Qulayligi**: To'liq klaviatura navigatsiyasi va ekran o'quvchi qo'llab-quvvatlash
- **Animatsiyalar**: Framer Motion yordamida silliq o'tishlar va mikro-interaksiyalar

## Texnologiyalar

- **Frontend**: React 18, React Router DOM
- **Stillar**: TailwindCSS, shadcn/ui komponentlari
- **Animatsiyalar**: Framer Motion
- **Ma'lumot Olish**: React Query (@tanstack/react-query), Axios
- **Qurish Vositasi**: Vite
- **Test**: Vitest, React Testing Library
- **Ikonlar**: Lucide React
- **Arxitektura**: Feature-Sliced Design (FSD)

## Talablar

- Node.js (v16 yoki yuqori)
- npm yoki yarn
- OpenWeatherMap API kaliti (https://openweathermap.org/api da bepul)

## O'rnatish

1. Repositoriyani klonlash:
```bash
git clone <repository-url>
cd weather-forecast-app
```

2. Bog'liqliklarni o'rnatish:
```bash
npm install
```

3. Ildiz papkada `.env` fayl yarating va OpenWeatherMap API kalitingizni qo'shing:
```env
VITE_OPENWEATHER_API_KEY=sizning_api_kalitingiz
```

**Muhim**: API kalitisiz ilova ishlamaydi. Bepul API kaliti olish uchun:
1. https://openweathermap.org/api ga tashrif buyuring
2. Bepul hisob yarating
3. API kaliti yarating
4. Yuqoridagi ko'rsatilganidek `.env` faylga qo'shing

4. Rivojlantirish serverini ishga tushiring:
```bash
npm run dev
```

5. Brauzeringizni oching va `http://localhost:5173` ga o'ting

## Mavjud Skriptlar

- `npm run dev` - Rivojlantirish serverini ishga tushirish
- `npm run build` - Ishlab chiqarish uchun qurish
- `npm run preview` - Ishlab chiqarish qurilmasini ko'rish
- `npm run lint` - ESLint ishga tushirish
- `npm test` - Testlarni ishga tushirish
- `npm run test:ui` - UI bilan testlarni ishga tushirish
- `npm run test:coverage` - Qamrov hisoboti bilan testlar

## API Konfiguratsiyasi

Bu ilova OpenWeatherMap API dan foydalanadi. Boshlash uchun:

1. [OpenWeatherMap](https://openweathermap.org/api) ga tashrif buyuring
2. Bepul hisob yarating
3. API kaliti yarating
4. API kalitini yuqorida ko'rsatilganidek `.env` faylga qo'shing

**401 Xatolik**: Agar "Unable to get weather data" va "Request failed with status code 401" xatoliklarini ko'rsangiz, bu API kalitingiz noto'g'ri yoki sozlanmaganligini anglatadi.

## Loyiha Tuzilishi

```
src/
├── app/                 # Ilova konfiguratsiyasi va global sozlash
│   ├── App.jsx         # Marshrutlash bilan asosiy ilova komponenti
│   └── styles/         # Global stillar
├── pages/              # Sahifa komponentlari
│   ├── HomePage.jsx    # Joriy ob-havo sahifasi
│   ├── ForecastPage.jsx # 7 kunlik prognoz sahifasi
│   └── SettingsPage.jsx # Sozlamalar va afzalliklar
├── features/           # Xususiyatga xos komponentlar
│   └── search/         # Shahar qidirish funksiyasi
├── entities/           # Biznes ob'ektlari
│   └── weather/        # Ob-havo bilan bog'liq komponentlar
├── shared/             # Umumiy yordamchi vositalar va komponentlar
│   ├── api/           # API xizmatlari
│   ├── hooks/         # Maxsus React hook'lar
│   ├── lib/           # Yordamchi funksiyalar
│   ├── providers/     # Kontekst provayderlari
│   └── ui/            # Qayta foydalaniladigan UI komponentlari
└── main.jsx           # Ilova kirish nuqtasi
```

## Batafsil Xususiyatlar

### Joriy Ob-havo
- Istalgan shahar uchun real vaqt ob-havo ma'lumotlari
- Avtomatik ob-havo aniqlash uchun geolokatsiya qo'llab-quvvatlash
- Harorat, namlik, shamol tezligi, bosim va ko'rinish kabi batafsil ob-havo ma'lumotlari
- Ob-havo ikonlari va tavsiflar

### 7 Kunlik Prognoz
- Kunlik bashoratlar bilan kengaytirilgan ob-havo prognozi
- Harorat diapazoni (min/max)
- Ob-havo sharoitlari va namlik
- Moslashuvchan grid layout

### Sozlamalar
- Mavzu almashtirish (yorug'/qorong'u rejim)
- Asosiy shahar konfiguratsiyasi
- Harorat birligi tanlash (Selsiy/Farengeyt)
- Mahalliy saqlash doimiyligi

### Moslashuvchan Dizayn
- Mobil-birinchi yondashuv
- Turli ekran o'lchamlari uchun moslashuvchan layoutlar
- Teginishga qulay interfeys

## Test

Ilova keng qamrovli testlarni o'z ichiga oladi:

- Yordamchi funksiyalar uchun birlik testlari
- UI komponentlari uchun komponent testlari
- API xizmatlari uchun integratsiya testlari
- Foydalanish qulayligi testlari

Testlarni ishga tushirish:
```bash
npm test
```

## Deploy qilish

1. Loyihani quring:
```bash
npm run build
```

2. `dist` papka ishlab chiqarishga tayyor fayllarni o'z ichiga oladi

3. Afzal ko'rgan hosting xizmatiga deploy qiling (Netlify, Vercel va boshqalar)

## Muhit O'zgaruvchilari

- `VITE_OPENWEATHER_API_KEY` - Sizning OpenWeatherMap API kalitingiz (majburiy)

## Hissa qo'shish

1. Repositoriyani fork qiling
2. Xususiyat branch yarating
3. O'zgarishlaringizni amalga oshiring
4. Yangi funksionallik uchun testlar qo'shing
5. Pull request yuboring

## Litsenziya

MIT Litsenziyasi - tafsilotlar uchun LICENSE faylini ko'ring

## Minnatdorchilik

- [OpenWeatherMap](https://openweathermap.org/) ob-havo ma'lumotlari uchun
- [shadcn/ui](https://ui.shadcn.com/) UI komponentlari uchun
- [Framer Motion](https://www.framer.com/motion/) animatsiyalar uchun
- [Lucide](https://lucide.dev/) ikonlar uchun

## 📞 Support

If you encounter any issues or have questions:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

---

**Happy coding! 🌟**
