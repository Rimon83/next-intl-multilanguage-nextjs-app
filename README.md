🚀 next-intl — Quick Start (Next.js App Router)

A minimal, recommended setup for internationalization in Next.js using next-intl (App Router).
Supports locales, message loading, pluralization, number/date/currency formatting, and a language switcher.

📁 Project structure (recommended)
```
app/
 └─ [locale]/
      ├─ layout.tsx
      ├─ page.tsx

i18n/
 ├─ request.ts
 └─ routing.ts

messages/
 ├─ en.json
 └─ fr.json

middleware.ts   (or proxy.ts)
next.config.ts
package.json
```
1) Install
```
npm install next-intl

```
2) i18n/routing.ts — define locales & helpers

Create i18n/routing.ts:
```
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "fr"],

  // Used when no locale matches
  defaultLocale: "en",

  // Optional: adds locale to URL (recommended)
  localePrefix: "always",
});

```
Why: central place for supported locales, default, and URL behaviour.

3) i18n/request.ts — load messages server-side (RSC safe)

Create i18n/request.ts:
```
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

 export default getRequestConfig(async ({requestLocale}) => {
   // Typically corresponds to the `[locale]` segment
   const requested = await requestLocale;
   const locale = hasLocale(routing.locales, requested)
     ? requested
     : routing.defaultLocale;
   return {
     locale,
     messages: (await import(`../messages/${locale}.json`)).default,
   };
 });
```
Why: getRequestConfig allows RSCs to load the correct message bundle for the current locale.

4) messages/*.json — translation files

Create messages/en.json:
```
{
  "Home": {
    "title": "Welcome to our website",
    "description": "This page demonstrates how to use next-intl for internationalization.",
    "welcomeUser": "Welcome, {name}! You have {count} new messages.",
    "notifications": "You have {count, plural, =0 {no subscribers yet} =1 {one subscriber} other {# subscribers}}",
    "price": "Total: {amount, number, ::currency/USD}",
    "percentage": "Completion: {value, number, ::percent}",
    "custom": "At most 2 fraction digits: {value, number, ::.##}",
    "date": "Today's date is {date, date, ::yyyyMMdd}",
    "time": "Current time is {time, time, ::HHmmss}",
    "fullDateTime": "Full date and time: {date, date, ::eeee, MMMM d, yyyy HHmmss}"
  },
  "Navbar": {
    "home": "Home",
    "about": "About",
    "contact": "Contact"
  },
  "About": {
    "title": "About Us",
    "description": "Learn more about our mission and values."
  }
}

```
Create messages/fr.json:
```
{
  "Home": {
    "title": "Bienvenue sur notre site Web",
    "description": "Cette page montre comment utiliser next-intl pour l’internationalisation.",
    "welcomeUser": "Bienvenue, {name} ! Vous avez {count} nouveaux messages.",
    "notifications": " Vous avez {count, plural, =0 {aucun abonné pour l'instant} =1 {un abonné} other {# abonnés}}",
    "price": " Total : {amount, number, ::currency/EUR}",
    "percentage": " Achèvement : {value, number, ::percent}",
    "custom": " Au plus 2 chiffres fractionnaires : {value, number, ::.##}",
    "date": " La date d'aujourd'hui est {date, date, ::yyyyMMdd}",
    "time": " L'heure actuelle est {time, time, ::HHmmss}",
    "fullDateTime": " Date et heure complètes : {date, date, ::eeee, MMMM d, yyyy HHmmss}"
  },
  "Navbar": {
    "home": "Accueil",
    "about": "À propos",
    "contact": "Contact"
  },

  "About": {
    "title": "À propos de nous",
    "description": "En savoir plus sur notre mission et nos valeurs."
  }
}

```
5) next.config.ts — enable next-intl plugin
```
import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
```
Why: plugin integrates next-intl with Next.js builds and App Router.

6) Middleware — enforce locale in URLs

Create middleware.ts (or proxy.ts depending on your deployment):
```
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};

```
Why: auto-redirects root or non-prefixed routes to the preferred locale (/ → /en), and reads Accept-Language.

7) app/[locale]/page.tsx — using useTranslations()

Create app/[locale]/page.tsx:
```
import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("Home");
  return (
    <div className="p-8">
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      {/* use dynamic values: */}
      <h1 className="text-xl text-green-500">use dynamic values</h1>
      <p>{t("welcomeUser", { name: "Alice", count: 5 })}</p>
      <br />

      {/* Cardinal Pluralization (one / other) */}
      <h1 className="text-xl text-green-500">Cardinal Pluralization</h1>
      <p>{t("notifications", { count: 0 })}</p>
      <p>{t("notifications", { count: 5 })}</p>
      <br/>

      {/* Number Formatting */}
      <h1 className="text-xl text-green-500">Number Formatting</h1>
      <p>{t("price", { amount: 1234.56 })}</p>
      <p>{t("percentage", { value: 0.75 })}</p>
      <p>{t("custom", { value: 3.14159 })}</p>
      <br/>

      {/* Date and Time Formatting */}
      <h1 className="text-xl text-green-500">Date and Time Formatting</h1>
      <p>{t("date", { date: new Date() })}</p>
      <p>{t("time", { time: new Date() })}</p>
      <p>{t("fullDateTime", { date: new Date() })}</p>
    </div>
  );
}

```

Why: useTranslations(namespace) is the simplest way to read strings and use ICU formatting.

8) Useful tips & notes

* ✅ Keep message keys identical across locale files.
* ✅ Use ICU syntax for plurals, numbers, and dates.
* ✅ getRequestConfig is RSC-safe and recommended for server message loading.
* ✅ localePrefix: 'always' keeps URLs explicit and SEO friendly.

9) Run your app
```
npm run dev
# open http://localhost:3000 → will redirect to /en (or /fr based on browser)
```

🎯 Conclusion (brief)

* next-intl gives you message loading, formatting and middleware with minimal boilerplate.
* Recommended for production apps needing robust i18n features (pluralization, dates, currency).
* Structure above is simple, scalable, and aligns with next-intl docs.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, please open an issue in the repository or contact the development team.

<div align="center">
Built with ❤️ for the Next JS

⭐ Star this repo if you found it helpful!