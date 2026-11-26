## Organizacja plików — colocation

Pliki używane wyłącznie przez daną trasę lub obszar aplikacji przechowuj przy
nim w `src/app/`. Dotyczy to komponentów, funkcji pomocniczych, danych, stylów
i treści, w tym plików MDX. Korzystaj z prywatnych folderów, takich jak
`_components`, `_lib` i `_content`, aby oddzielić te zasoby od routingu.
Przykład: treści dokumentacji przechowuj w `src/app/docs/_content/`.

Poza `src/app/` umieszczaj zasoby współdzielone przez różne obszary aplikacji,
np. komponenty UI w `src/components/ui/` i wspólne funkcje w `src/lib/`.
Pliki wymagane przez konwencje narzędzi umieszczaj w wymaganych lokalizacjach,
np. `src/mdx-components.tsx`. Nie przenoś istniejących plików niezwiązanych
z wykonywanym zadaniem wyłącznie w celu dostosowania ich do tej zasady.

## Style i warianty

Używaj `cva` wyłącznie wtedy, gdy komponent wymaga wariantów stylów.
Dla stałych stylów stosuj klasy Tailwind bezpośrednio w `className`.

## Wspólne komponenty formularzy

W ekranach aplikacji używaj `Input` z `src/components/ui/input.tsx` dla typów `text`,
`email`, `search` i `password` oraz `RadioGroup` z `src/components/ui/radio-group.tsx`
dla wyboru dostawy, płatności, rozmiaru i koloru. Nie duplikuj ich stylów ani logiki
w komponentach ekranów. Szczegóły API i walidacji: `docs/ui/forms.md`; przykłady
stanów: `/design-system`. Jeśli potrzebny jest nowy rodzaj kontrolki, rozszerz
warstwę wspólnych komponentów i uzupełnij dokumentację oraz design system.

## Nazwy commitów

Gdy użytkownik prosi o nazwę lub treść commita, zastosuj skill
`docs/skills/commit-message/SKILL.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
