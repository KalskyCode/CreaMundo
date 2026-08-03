# 🗺️ CreaMundo — Local-First & Zero-Knowledge Worldbuilding Platform

> **CreaMundo** to aplikacja webowa stworzona dla pisarzy, Mistrzów Gry i twórców światów. Łączy modułową edycję tekstu z wizualnym mapowaniem relacji oraz szyfrowaniem end-to-end, dając pełną kontrolę nad danymi w modelu **local-first**.

![CreaMundo App Preview](./docs/hero-preview.png) *(Dodaj tu zrzut ekranu lub animowany GIF)*

[![Next.js](https://img.shields.io/badge/Next.js-14%2B-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Security](https://img.shields.io/badge/Privacy-Zero--Knowledge%20E2E-green)]()
[![Architecture](https://img.shields.io/badge/Architecture-Local--First-orange)]()

---

## 🌟 Kluczowe Funkcjonalności

- 🔒 **Zero-Knowledge Architecture:** Dane szyfrowane lokalnie po stronie klienta przy użyciu natywnego **WebCrypto API**. Pełna prywatność treści i brak możliwości odczytania danych przez podmioty trzecie.
- ⚡ **Local-First & Offline Support:** Pamięć podręczna oparta na **IndexedDB** zapewnia natychmiastowy czas reakcji interfejsu (zero lagów sieciowych) i pełną funkcjonalność offline.
- 🧠 **Wizualne Mapowanie Narracji:** Interaktywne grafy połączeń pomiędzy postaciami, frakcjami i lokacjami napędzane przez **React Flow**.
- 📝 **Modułowy Edytor Tekstu:** Zaawansowany edytor notatek i artykułów encyklopedycznych oparty o framework **Tiptap**.

---

## 🛠️ Stack Technologiczny

| Obszar | Użyta technologia | Rola w projekcie |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** | Architektura aplikacji, nowoczesny routing i komponenty |
| **Język** | **TypeScript** | Ścisłe typowanie skomplikowanych struktur danych narracyjnych |
| **Lokalny Storage** | **IndexedDB** | Przechowywanie wpisów i grafów w pamięci podręcznej przeglądarki |
| **Bezpieczeństwo** | **WebCrypto API** | Szyfrowanie treści i zarządzenie kluczami po stronie klienta (E2E) |
| **Grafy & Relacje** | **React Flow** | Renderowanie interaktywnych drzew relacji i węzłów świata |
| **Rich Text Editor** | **Tiptap** | Rozszerzalny edytor treści z obsługą formatowania i osadzania węzłów |

---

## 🔐 Architektura Bezpieczeństwa (Zero-Knowledge)

Aplikacja rozwiązuje problem prywatności, z którym zmagają się pisarze powierzający swoje nieopublikowane dzieła tradycyjnym chmurom:

1. **Generowanie Klucza:** Klucze kryptograficzne są generowane wyłącznie w przeglądarce użytkownika.
2. **Szyfrowanie Przed Zapisem:** Wpis do bazy IndexedDB trafia wyłącznie w formie zaszyfrowanego ciągu bajtów.
3. **Brak Wycieku Metadanych:** Zewnętrzne serwery (w przypadku synchronizacji) przetwarzają wyłącznie nieczytelny szyfrogram.

---

## 🚀 Uruchomienie Lokalne

```bash
# Klonowanie repozytorium
git clone [https://github.com/twoj-nick/creamundo.git](https://github.com/twoj-nick/creamundo.git)

# Przejście do katalogu
cd creamundo

# Instalacja zależności
npm install

# Uruchomienie środowiska deweloperskiego
npm run dev