# E-commerce Web

E-commerce Web to frontend sklepu i panelu klienta. Aplikacja używa Next.js (App Router), Reacta, TypeScriptu i Tailwinda. Dokumentacja korzysta z MDX i Fumadocs.

## Struktura repozytorium

Konfigurację i pliki uruchomieniowe projektu trzymaj w katalogu głównym.

- `.agents/`
- `.agents/skills/` — trzymaj każdy skill w osobnym katalogu.
- `.agents/skills/<nazwa>/`
- `.agents/skills/<nazwa>/SKILL.md` — opisz sposób wykonania powtarzalnego zadania.
- `AGENTS.md` — zapisuj zasady pracy w repozytorium.
- `README.md` — opisz konfigurację i uruchamianie projektu.
- `src/` — kod współdzielony przez niezależne obszary trzymaj poza `app/`.
- `src/app/` — definiuj trasy zgodnie z konwencjami Next.js.
- `src/app/<trasa-lub-grupa>/` — stosuj **colocation**. Pliki jednej trasy umieszczaj przy niej, a pliki kilku tras danego obszaru w ich najbliższym wspólnym segmencie. Style trzymaj obok pliku, który je importuje.
- `src/app/<trasa-lub-grupa>/_components/` — komponenty lokalne.
- `src/app/<trasa-lub-grupa>/_content/` — treści MDX.
- `src/app/<trasa-lub-grupa>/_lib/` — lokalne funkcje pomocnicze.
- `src/assets/`
- `src/assets/fonts/` — lokalne pliki fontów.
- `src/assets/icons/` — ikony SVG.
- `src/components/`
- `src/components/common/` — wspólne elementy aplikacji.
- `src/components/ui/` — podstawowe komponenty interfejsu.
- `src/hooks/` — współdzielone hooki.
- `src/lib/` — wspólne funkcje pomocnicze.

## Standardy kodu

- Natywne atrybuty elementów typuj przez `React.ComponentProps<"element">`. Dyrektywę `"use client"` dodawaj na granicy kodu wymagającego stanu, hooków lub obsługi zdarzeń.
- Stałe klasy Tailwinda zapisuj w `className`. Stosuj `cva`, gdy komponent ma warianty stylów.
- W formularzach używaj wspólnego `Input` dla pól `text`, `email`, `search` i `password` oraz `RadioGroup` dla dostawy, płatności, rozmiaru i koloru.
- Po zmianie publicznych propsów lub zachowania komponentu uaktualnij jego przykład i dokumentację w design systemie. Strony komponentów kończ sekcją `## API`.

## Skille

Skille przechowuj w `.agents/skills/<nazwa>/SKILL.md`. Używaj pól `name` i `description` oraz sekcji **Kiedy użyć**, **Kroki** i **Wynik**. Instrukcje pisz po polsku.

Do przygotowania wiadomości commita, wykonania commita, publikacji i scalenia używaj `.agents/skills/git-commit/SKILL.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
