# MODUM - İyi Oluş Uygulaması

React Native + Expo ile geliştirilmiş modern bir iyi oluş (wellness) uygulaması.

## Özellikler

- 🎨 Modern ve şık glassmorphism tasarım
- 🌈 Mordan maviye gradient arka plan
- 📱 Üç ana ekran:
  - **Giriş Ekranı**: Öğrenci bilgileri ile giriş
  - **Ana Menü**: Ruhsal, Fiziksel ve Stres Azaltma kategorileri
  - **Anket Ekranı**: Emoji bazlı ruh hali değerlendirmesi

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Uygulamayı başlatın:
```bash
npm start
```

3. iOS veya Android simülatöründe çalıştırın:
```bash
npm run ios
# veya
npm run android
```

## Proje Yapısı

```
modum-app/
├── App.js                 # Ana uygulama dosyası ve navigasyon
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js      # Giriş ekranı
│   │   ├── MainMenuScreen.js   # Ana menü ekranı
│   │   └── SurveyScreen.js     # Anket ekranı
│   └── components/
│       └── GlassCard.js        # Glassmorphism kart bileşeni
├── package.json
├── app.json
└── babel.config.js
```

## Teknolojiler

- React Native
- Expo
- React Navigation
- Expo Linear Gradient
- Lucide React Native (İkonlar)

## Tasarım Özellikleri

- **Renkler**: Mor (#6A1B9A) → Mavi (#1E88E5) gradient
- **Kartlar**: Glassmorphism efekti, borderRadius: 20
- **Font**: Modern Sans-Serif (System font)

## Lisans

Bu proje eğitim amaçlı geliştirilmiştir.
