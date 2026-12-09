---
name: git-commit
description: Przygotuj wiadomość Conventional Commits, wykonaj commit lub po akceptacji opublikuj i scal gałąź.
---

# Commit, publikacja i scalenie

## Kiedy użyć

Gdy użytkownik prosi o przygotowanie lub sprawdzenie wiadomości, wykonanie commita albo publikację i scalenie gałęzi.

## Kroki

1. **Ustal zakres.** Sprawdź `git status` i zmiany w indeksie. Jeśli potrzeba, sprawdź też zmiany robocze i nowe pliki. Do publikacji ustal zdalne repozytorium i obie gałęzie. Przy scaleniu z `main` bieżąca gałąź jest źródłowa, chyba że użytkownik wskazał inaczej.
2. **Przygotuj wiadomość.** Napisz krótki angielski nagłówek `type(scope): description`. Pomiń `scope`, jeśli brak jednoznacznego zakresu. Zmianę łamiącą oznacz `!`.
3. **Uzyskaj zgodę.** Gdy użytkownik zleca commit na gałęzi innej niż `main`, zaproponuj razem commit, publikację tej gałęzi i scalenie jej do `main` według wzoru poniżej. Jeśli użytkownik wskazał inne gałęzie, użyj ich. Przy prośbie o wyłącznie lokalny commit lub przy commicie na `main` zapytaj tylko: „Czy akceptujesz `<wiadomość>` i zgadzasz się na commit na gałęzi `<gałąź>`?”. Zaczekaj na wyraźną zgodę. Zapytaj ponownie, jeśli zmieni się wiadomość, zakres, repozytorium lub gałąź.
4. **Wykonaj uzgodnione operacje.** Po akceptacji zapisz commit. Jeśli użytkownik potwierdził też publikację i scalenie, wypchnij gałąź źródłową, scal ją metodą dostępną w repozytorium i sprawdź wynik na zdalnej gałęzi docelowej.

### Wzór potwierdzenia publikacji i scalenia

Podstaw rzeczywistą wiadomość, nazwy gałęzi i nazwę zdalnego repozytorium.

```markdown
## Publikacja i scalenie zmian

### Wiadomość commita

`chore(skills): add commit publishing and merge workflow`

### Gałęzie

`Feature/ECOM-56` → `main`

### Potwierdzenie

Czy akceptujesz wiadomość i zgadzasz się na utworzenie commita, opublikowanie `Feature/ECOM-56` w `origin` oraz scalenie jej do `main`?
```

## Wynik

Na prośbę o tytuł zwróć sam nagłówek, a przy sprawdzaniu wskaż potrzebną korektę. Po wykonaniu operacji podaj identyfikator commita i wynik publikacji oraz scalenia, jeśli były zlecone.
