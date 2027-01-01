# Pfotenpfadfinder Landingpage

Technische Basis der Pfotenpfadfinder-Website auf Next.js 16, React 19 und Tailwind CSS.

## Vorschau

Mit `npm run vorschau` startet die lokale [Website](http://127.0.0.1:3237/). Das [Beratungsformular](http://127.0.0.1:3237/maulkorbberatung#kontakt) erfordert vier Maße und drei Fotos.

Netlify baut für Pull Requests und Branch-Deploys eine Vorschau mit `NEXT_PUBLIC_DEPLOY_PREVIEW=true`. Sie fordert Suchmaschinen zum Ausschluss der Seiten auf. Beide Formulare prüfen die Eingaben lokal und versenden keine Daten. Der Build erzeugt in der Vorschau keine Netlify-Formulare. Die direkten Kontaktlinks bleiben aktiv. Der Link zur Vorschau ist öffentlich.

## Schutz der Formulare

Auf Netlify nimmt die Edge Function `contact` Formular-POSTs unter `/contact-form.html` nur im veröffentlichten Produktionsdeploy entgegen. Sie prüft Herkunft, Größe und Feldschema, kontrolliert die JPEG-Kopfdaten und gibt die neu aufgebaute Anfrage an Netlify Forms weiter. Die zweite Edge Function `form-routes` lehnt Formular-POSTs auf anderen öffentlichen Seiten ab. Wer weitere Formulare oder Server Actions ergänzt, muss deren Pfade berücksichtigen. Bei einem Wechsel des Hosters brauchen diese Regeln eine entsprechende serverseitige Umsetzung.

Die Auswahl im Browser erlaubt JPG, PNG und WebP bis 25 MB je Original. An Netlify gehen maximal drei neu kodierte JPEGs mit jeweils höchstens 1.600 Pixeln Kantenlänge und 2,4 MB. Die Größen- und Formatprüfung ist kein Virenscan. Behandle angehängte Dateien als fremde Inhalte und teile die direkten Downloadlinks nicht öffentlich.

Vor der Freigabe im Netlify-Deploy-Log die beiden Edge Functions und das [Anfragelimit](https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/) von sechs Anfragen pro IP und Domain in 60 Sekunden prüfen. Die Durchsetzung kann verzögert einsetzen. Prüfe die Erkennung beider Formulare und ihrer Honeypots im [Netlify-Dashboard](https://docs.netlify.com/manage/forms/spam-filters/). Bei der Versandabnahme müssen die Benachrichtigungen und alle drei Fotos ankommen. Bei einer 429-Antwort bleiben die Eingaben erhalten.

## Eingangsbestätigungen

Nach einer [verifizierten Formularübermittlung](https://docs.netlify.com/build/functions/trigger-on-events/) ruft Netlify `netlify/functions/submission-created.ts` auf. Im veröffentlichten Produktionsdeploy hängt die Eingangsbestätigung vom Angebot ab. Für die Betreuung gibt es je einen Text mit und ohne festen Zeitraum. Beide erklären die gemeinsame Gassirunde vor der ersten Betreuung. Bei der Maulkorbberatung erklärt Michelle, wie sie den Termin vereinbart und was zur Anprobe hilfreich ist. Die Kundenmail enthält keine persönlichen Eingaben. Die HTML- und Textversion stehen in `netlify/mail/receipt.ts`. Die Auswahl im Preisrechner ist keine Verfügbarkeitsprüfung.

1. Für das in `SITE_DATA.contact.email` angegebene Gmail-Konto die Bestätigung in zwei Schritten aktivieren und ein eigenes [Google-App-Passwort](https://support.google.com/accounts/answer/185833?hl=de) für den Formularversand erstellen.
2. Unter [Netlify → Environment variables](https://app.netlify.com/projects/pfotenpfadfinder/configuration/env) den Wert als Secret `PFOTEN_GMAIL_APP_PASSWORD` für **Production** und **Functions** speichern. Andere Kontexte leer lassen. Den Wert weder ins Repository noch in die öffentliche Next.js-Konfiguration eintragen.
3. Nach dem Speichern einen Produktionsdeploy mit der Funktion veröffentlichen. Die bisherigen Formularbenachrichtigungen an Michelle bleiben separat. Ohne App-Passwort nimmt Netlify die Nachrichten weiterhin an und die Funktion protokolliert den fehlenden Zugang.
4. Zur Abnahme mit einer eigenen, vom Absender abweichenden Adresse beide Formulare prüfen. Jeweils Eingang in Netlify Forms, passende Bestätigung im Postfach und Antwortadresse kontrollieren. Bei Fehlern die Funktionsprotokolle von `submission-created` prüfen. Für einen Austausch des Schlüssels den neuen Wert setzen, erneut deployen und das alte App-Passwort bei Google widerrufen.

### Interne Benachrichtigung

Für dieselbe verifizierte Übermittlung erstellt `netlify/mail/notification.tsx` eine separate
Mail an die feste Adresse aus `SITE_DATA.contact.email`. Die geprüfte Kundenadresse dient dabei
als Antwortadresse. Netlify-Uploads werden nur verlinkt. Bei einer unbekannten Upload-Adresse
führt der Ersatzlink ins Netlify-Formulararchiv. Direkte Bildlinks vertraulich behandeln und beim
Weiterleiten oder Antworten auf den zitierten Mailverlauf achten.

Beim ersten Produktionsdeploy beide Formulare gegen das Postfach prüfen, insbesondere die drei
Fotolinks einer echten Netlify-Übermittlung. Die bestehende Standardbenachrichtigung in Netlify
läuft unabhängig weiter. Nach der Abnahme unter **Forms → Submission notifications** prüfen,
ob die bisherige Benachrichtigung für alle Formulare noch für andere Zwecke benötigt wird,
und Doppelzustellungen vermeiden.

## React Doctor

`npm run doctor` prüft das gesamte Projekt mit der im Lockfile festgelegten CLI. Der gleichnamige GitHub-Workflow läuft bei Pull Requests, bei Pushes auf `main` und auf manuellen Aufruf. Er prüft Abhängigkeiten einschließlich der Entwicklungswerkzeuge mit `npm audit`. Der externe Socket-Scan, die Telemetrie und die Score-API sind deaktiviert. Der Job schlägt bei einem unvollständigen Scan, Fehlern, Sicherheitsbefunden oder einem hohen bzw. kritischen npm-Befund fehl. Sonstige Hinweise erscheinen im Protokoll.

## Tech Stack

- **Runtime:** Node.js 24 (at least 24.15.0) with npm 12.2.3
- **Framework:** Next.js 16 mit React 19
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Theme:** next-themes for dark mode support
- **Deployment:** Netlify Zero-Config/OpenNext

## Getting Started

Use the Node.js 24 release selected by `.nvmrc` and npm 12.2.3, matching CI and Netlify. Install dependencies with compatibility checks enabled:

```bash
npm ci --strict-peer-deps --engine-strict
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Generate the Netlify form, responsive AVIF previews and production site
- `npm run start` - Start production server
- `npm run lint` - Run Oxlint with type-aware Next.js, React, and accessibility rules
- `npm run typecheck` - Run the stable TypeScript compiler
- `npm test` - Run unit tests once with Vitest
- `npm run test:watch` - Run unit tests in watch mode
- `npm run test:e2e` - Run Playwright smoke tests
- `npm run generate:form` - Regenerate the Netlify form blueprint from the shared field data
- `npm run perf:js` - Check initial JavaScript budgets on a running production server. Use `npm run perf:js -- --static` after the build to check the generated pages directly, as in CI.
- `npm run format` - Format code with Oxfmt and sort Tailwind classes
- `npm run format:check` - Check formatting without writing files
- `npm run knip` - Find unused files, exports, and dependencies
- `npm run check` - Run formatting, lint, typecheck, unit tests, and Knip

## Development

This project uses:

- **Oxlint** with type-aware Next.js, React, TypeScript, and accessibility rules
- **Oxfmt** for formatting and Tailwind class sorting
- **Vitest** and **Playwright** for automated tests
- **simple-git-hooks** for pre-commit and pre-push hooks

### shadcn lint

`@shadcn/lint` is registered as an Oxlint plugin in `.oxlintrc.json` and runs through the existing `npm run lint`, `npm run check`, and pre-push workflow. Following the [official setup](https://github.com/shadcn-ui/lint/blob/main/SETUP.md), no additional shadcn rules are enabled yet; the existing lint policies are preserved.

Enable selected `shadcn/*` rules in the `rules` object of `.oxlintrc.json`. See the [available rules](https://github.com/shadcn-ui/lint#rules) and [design-system configuration examples](https://github.com/shadcn-ui/lint/blob/main/docs/design-systems.md). Component imports (`@/components/ui`) and the Tailwind theme (`app/globals.css`) are discovered through `components.json`.

## Checks before production

- Google reviews are a manually verified snapshot in `lib/google-reviews.ts`, with short excerpts, individual source links and a visible verification date. Update the rating, count, excerpts and date together after checking the Google profile; there is no automatic sync or third-party widget.
- Check the full-width panorama, both fades, caption and centered headline on desktop and mobile.

- Verify in the Netlify dashboard whether Netlify Analytics is actually enabled. Its privacy text is intentionally unchanged until the operator confirms the dashboard state.
- Use a Deploy Preview to check routes, images, headers, caching and form validation. Test Netlify form detection separately before the production launch.
