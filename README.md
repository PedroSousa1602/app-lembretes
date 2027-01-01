# App Lembretes

Aplicação móvel de lembretes construída com **React** e **Capacitor**, com agendamento de notificações locais no **Android** (`@capacitor/local-notifications`) e persistência local no navegador/WebView com `localStorage`.

## Funcionalidades
* Criação de lembretes com título, descrição, data, hora e antecedência do aviso (ex.: `30 min antes`, `1 hora`, `2 horas`).
* Validação dos campos do formulário antes de guardar.
* Agendamento de notificações locais no Android com cálculo da hora de disparo a partir da antecedência escolhida.
* Persistência dos lembretes em `localStorage`.

## Tecnologias utilizadas
* **React** (Vite / SPA)
* **Capacitor** (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`)
* **@capacitor/local-notifications**
* **Android Studio** (testado no emulador Pixel 10)

## Como correr em desenvolvimento (Web)
```bash
npm install
npm run dev
```

## Como gerar e correr no Android
1. Compila a aplicação web:
   ```bash
   npm run build
   ```
2. Sincroniza os ficheiros e plugins com o projeto Android:
   ```bash
   npx cap sync
   ```
3. Abre o projeto no Android Studio e executa no emulador ou dispositivo:
   ```bash
   npx cap open android
   ```

## Permissões Android
No ficheiro `android/app/src/main/AndroidManifest.xml`, certifica-te de que tens as permissões necessárias para notificações e alarmes exatos:
```xml
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />
```
