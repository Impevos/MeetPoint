# MeetPoint

## Kurulum

```bash
npm install
cp .env.example .env.local
```

`.env.local` dosyasını Supabase panelindeki `Project Settings > API` ekranından aldığınız
değerlerle doldurun. Yalnızca **anon (public)** anahtarı kullanılmalı; `service_role`
anahtarı tarayıcıya gönderilen koda konulmamalı.

```bash
npm run dev
```

Ortam değişkenleri tanımlı değilken uygulama açılır ama ekranın üstünde bir uyarı bandı
gösterilir; giriş, kayıt ve destek formu çalışmaz.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Tip kontrolü yapar ve üretim derlemesi alır |
| `npm run lint` | Oxlint çalıştırır |
| `npm run preview` | Alınan derlemeyi yerelde sunar |

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
